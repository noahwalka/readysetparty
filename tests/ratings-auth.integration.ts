import {
  test,
  expect,
  type APIRequestContext,
  type Page,
} from "@playwright/test";
import { randomUUID } from "node:crypto";
import { games } from "../src/lib/registry";
import { ratings, type PublicRating } from "../src/lib/ratings";
import { readArchive } from "../scripts/ratings-audit";
import { publicPacks } from "../src/content/ratings/catalog";
import { packBanks } from "../scripts/content-audit";

const origin = "http://127.0.0.1:3278";
const provider = "http://127.0.0.1:3279";
const slug = "would-you-rather",
  gamePath = "/games/" + slug;
const password = "Fixture-only-passphrase!";
const deck = (game: string, rating: string) =>
  "/api/decks/" + game + "?rating=" + encodeURIComponent(rating);
const action = (
  api: APIRequestContext,
  name: string,
  data: Record<string, unknown> = {},
) => api.post("/api/account/" + name, { headers: { Origin: origin }, data });
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
const rButton = (page: Page) => button(page, "R — After Dark (18+)");
async function login(api: APIRequestContext, local: string) {
  const res = await action(api, "login", {
    email: local + "@example.test",
    password,
  });
  expect(res.status()).toBe(200);
  return (await res.json()).account as {
    id: string;
    verified: boolean;
    adult: boolean;
  };
}
async function deny(api: APIRequestContext, status: number) {
  const res = await api.get(deck(slug, "R"));
  expect(res.status()).toBe(status);
  expect(res.headers()["cache-control"]).toMatch(/no-store/i);
  expect(Object.keys(await res.json())).toEqual(["error"]);
}
async function play(page: Page) {
  const res = page.waitForResponse((r) => r.url().includes("/api/decks/"));
  await button(page, "Start game").click();
  return res;
}

function validCards(
  cards: unknown,
  gameId: string,
  rating: string,
  ids: Set<string>,
) {
  if (!Array.isArray(cards)) return false;
  return cards.every((c) => {
    if (
      !c ||
      c.gameId !== gameId ||
      c.rating !== rating ||
      typeof c.id !== "string" ||
      !c.id ||
      ids.has(c.id) ||
      typeof c.text !== "string" ||
      !c.text.trim() ||
      typeof c.category !== "string" ||
      !c.category.trim()
    )
      return false;
    ids.add(c.id);
    return true;
  });
}

test("direct public deck routes enforce every game's tier mapping, structure, uniqueness and cache policy", async ({
  request,
}) => {
  const publicIds = new Set<string>();
  for (const game of games) {
    const tiers = game.availableRatings.length ? ["G", "PG", "PG-13"] : ["G"];
    for (const r of tiers) {
      const result = await request.get(deck(game.slug, r));
      expect(result.status(), game.slug + " " + r).toBe(200);
      const payload = await result.json();
      expect(payload.gameId).toBe(game.slug);
      expect(payload.rating).toBe(r);
      expect(
        validCards(payload.cards, game.slug, r, publicIds),
        game.slug + " " + r,
      ).toBe(true);
      const expected = game.availableRatings.length
        ? publicPacks[game.pack][game.slug][r as PublicRating]
        : (packBanks[game.pack][game.slug] ?? []);
      expect(payload.cards.length).toBe(expected.length);
      expect(payload.cards.map((c: { id: string }) => c.id).sort()).toEqual(
        expected.map((c) => c.id).sort(),
      );
    }
    const blocked = await request.get(deck(game.slug, "R"));
    expect(blocked.status()).toBe(game.availableRatings.length ? 401 : 400);
    expect(Object.keys(await blocked.json())).toEqual(["error"]);
  }
  for (const path of [deck(slug, "bogus"), "/api/decks/" + slug]) {
    const result = await request.get(path);
    expect(result.status()).toBe(400);
  }
  expect((await request.get(deck("unregistered", "G"))).status()).toBe(404);
});

test("guest can change safe ratings, cancel the gate, finish a public round and replay the last tier", async ({
  page,
}) => {
  await page.goto(gamePath);
  await expect(button(page, "G — Everyone")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await button(page, "PG-13 — Spicy").click();
  await rButton(page).click();
  const modal = page.getByRole("dialog", { name: "Unlock After Dark" });
  await expect(modal).toContainText(
    "The party is just getting started. Create a free account to unlock our R-rated questions, challenges, and games.",
  );
  for (const text of [
    "Free access to After Dark content",
    "No credit card required",
    "Exclusive adult-oriented game decks",
    "Save your favorite games",
  ])
    await expect(modal.getByText(text, { exact: true })).toBeVisible();
  await expect(
    modal.getByRole("link", { name: "Create Free Account" }),
  ).toHaveAttribute("href", "/sign-up?game=" + slug);
  await expect(modal.getByRole("link", { name: "Sign In" })).toHaveAttribute(
    "href",
    "/sign-in?game=" + slug,
  );
  await modal
    .getByRole("button", { name: "Continue Without R-Rated Content" })
    .click();
  const reply = await play(page);
  expect((await reply.json()).rating).toBe("PG-13");
  await expect(page.locator(".round-rating")).toHaveAttribute(
    "data-rating",
    "PG-13",
  );
  await button(page, "Finish game").click();
  const again = page.waitForResponse((r) =>
    r.url().includes(deck(slug, "PG-13")),
  );
  await button(page, "Play again").click();
  expect((await again).status()).toBe(200);
  await button(page, "Change rating").click();
  await expect(button(page, "PG-13 — Spicy")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await button(page, "PG — Playful").click();
  expect((await (await play(page)).json()).rating).toBe("PG");
});

test("guest credentials, local preference flags and direct intent URLs never authorize R", async ({
  page,
}) => {
  await page.goto(gamePath);
  await page.evaluate(() => {
    localStorage.setItem(
      "ready-set-party:v1",
      JSON.stringify({
        rating: "R",
        verified: true,
        adult: true,
        players: 4,
        favorites: [],
      }),
    );
    sessionStorage.setItem(
      "party-rating-return",
      JSON.stringify({ slug: "would-you-rather", until: Date.now() + 60000 }),
    );
  });
  await page.goto(gamePath + "?intent=after-dark");
  await expect(rButton(page)).toHaveAttribute("aria-pressed", "false");
  await rButton(page).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await deny(page.request, 401);
});

for (const local of ["unverified", "unverified-adult", "fresh"]) {
  test(
    local + " requires both server-verified email and self-attestation",
    async ({ request }) => {
      const account = await login(request, local);
      expect(account.adult).toBe(false);
      expect(account.verified).toBe(local === "fresh");
      await deny(request, 403);
      if (!account.verified) {
        expect(
          (
            await action(request, "adult", {
              ownerId: account.id,
              confirmation: true,
            })
          ).status(),
        ).toBe(403);
        await deny(request, 403);
      }
    },
  );
}

test("R deck retrieval requires current authorization and only returns cards for that game and tier", async ({
  request,
}) => {
  await login(request, "adult");
  const ids = new Set<string>();
  const catalog = readArchive().decks;
  for (const game of games.filter((g) => g.availableRatings.includes("R"))) {
    const res = await request.get(deck(game.slug, "R"));
    expect(res.status(), game.slug).toBe(200);
    expect(res.headers()["cache-control"]).toMatch(/private.*no-store/i);
    expect(res.headers().vary?.toLowerCase()).toContain("cookie");
    expect(res.headers()["x-robots-tag"]).toMatch(/noindex/i);
    const data = await res.json();
    expect(data.gameId).toBe(game.slug);
    expect(data.rating).toBe("R");
    expect(data.cards.length, game.slug).toBe(catalog[game.slug].count);
    expect(validCards(data.cards, game.slug, "R", ids), game.slug).toBe(true);
  }
  expect((await action(request, "logout")).status()).toBe(200);
  await deny(request, 401);
});

test("sign-in from the gate restores only the explicitly requested game; signout clears live protected play", async ({
  page,
  context,
}) => {
  await page.goto(gamePath);
  await rButton(page).click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: "Sign In", exact: true })
    .click();
  await page.getByLabel("Email address").fill("adult-return@example.test");
  await page.getByLabel("Password", { exact: true }).fill(password);
  await button(page, "Sign in").click();
  await expect(page).toHaveURL(new RegExp("/games/" + slug));
  await expect(rButton(page)).toHaveAttribute("aria-pressed", "true");
  const res = await play(page);
  expect(res.status()).toBe(200);
  const data = await res.json();
  await expect(page.locator(".round-rating")).toHaveAttribute(
    "data-rating",
    "R",
  );
  const shown = await page.locator(".live-game").innerText();
  expect(data.cards.some((c: { text: string }) => shown.includes(c.text))).toBe(
    true,
  );
  const persisted = await page.evaluate(() =>
    JSON.stringify({ local: localStorage, session: sessionStorage }),
  );
  expect(
    data.cards.some(
      (c: { text: string; id: string }) =>
        persisted.includes(c.text) || persisted.includes(c.id),
    ),
  ).toBe(false);
  const settings = await context.newPage();
  await settings.goto("/account");
  await button(settings, "Sign out").click();
  await expect(page.locator(".live-game")).toHaveCount(0);
  await expect(rButton(page)).toHaveAttribute("aria-pressed", "false");
  const remaining = await page.locator("body").textContent();
  expect(
    data.cards.some((c: { text: string }) => remaining?.includes(c.text)),
  ).toBe(false);
  await deny(page.request, 401);
});

test("public ratings and favorites sync but R cannot become the saved default", async ({
  request,
  browser,
}) => {
  const user = await login(request, "preferences");
  const headers = { Origin: origin };
  const prefs = {
    ownerId: user.id,
    rating: "PG-13",
    players: 5,
    favorites: ["charades"],
  };
  expect(
    (
      await request.put("/api/account/preferences", { headers, data: prefs })
    ).status(),
  ).toBe(200);
  expect(
    (
      await request.put("/api/account/preferences", {
        headers,
        data: { ...prefs, rating: "R" },
      })
    ).status(),
  ).toBe(400);
  expect(
    (
      await request.put("/api/account/preferences", {
        headers,
        data: { ...prefs, ownerId: "previous-player" },
      })
    ).status(),
  ).toBe(409);
  const device = await browser.newContext({ baseURL: origin });
  try {
    await login(device.request, "preferences");
    const saved = await device.request.get("/api/account/preferences");
    expect(await saved.json()).toEqual({
      rating: "PG-13",
      players: 5,
      favorites: ["charades"],
    });
    const page = await device.newPage();
    await page.goto(gamePath + "?intent=after-dark");
    await expect(button(page, "PG-13 — Spicy")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(rButton(page)).toHaveAttribute("aria-pressed", "false");
  } finally {
    await device.close();
  }
});

test("signup, mailbox verification, explicit age confirmation, password reset and deletion", async ({
  request,
}) => {
  const email = "new-" + randomUUID() + "@example.test";
  const returnTo = gamePath + "?intent=after-dark";
  expect(
    (await action(request, "signup", { email, password, returnTo })).status(),
  ).toBe(200);
  await deny(request, 401);
  const link = async () =>
    String(
      (
        await (
          await request.get(
            provider + "/mailbox?email=" + encodeURIComponent(email),
          )
        ).json()
      ).link,
    );
  const confirmed = await request.get(await link(), { maxRedirects: 0 });
  expect(confirmed.status()).toBe(303);
  expect(confirmed.headers().location).toContain("/sign-in");
  const logged = await action(request, "login", { email, password, returnTo });
  expect(logged.status()).toBe(200);
  const { account } = await logged.json();
  expect(account.verified).toBe(true);
  expect(account.adult).toBe(false);
  await deny(request, 403);
  expect(
    (await action(request, "adult", { confirmation: false })).status(),
  ).toBe(400);
  expect(
    (
      await action(request, "adult", {
        confirmation: true,
        ownerId: account.id,
      })
    ).status(),
  ).toBe(200);
  expect((await request.get(deck(slug, "R"))).status()).toBe(200);
  expect((await action(request, "logout")).status()).toBe(200);
  expect((await action(request, "forgot", { email, returnTo })).status()).toBe(
    200,
  );
  const reset = await request.get(await link(), { maxRedirects: 0 });
  expect(reset.status()).toBe(303);
  expect(reset.headers().location).toContain("/account/reset");
  const newPassword = password + "Changed";
  expect(
    (
      await action(request, "reset", { password: newPassword, returnTo })
    ).status(),
  ).toBe(200);
  expect(
    (await action(request, "reset", { password: newPassword })).status(),
  ).toBe(400);
  await action(request, "logout");
  expect((await action(request, "login", { email, password })).status()).toBe(
    401,
  );
  expect(
    (await action(request, "login", { email, password: newPassword })).status(),
  ).toBe(200);
  expect(
    (
      await action(request, "delete", {
        ownerId: account.id,
        confirmation: "DELETE",
      })
    ).status(),
  ).toBe(200);
  await deny(request, 401);
  expect(
    (await action(request, "login", { email, password: newPassword })).status(),
  ).toBe(401);
});

test("each objective quiz and memory game keeps its original rules and deck", async ({
  request,
  page,
}) => {
  for (const game of games.filter(
    (g) => g.pack === "quiz" && g.number !== 75,
  )) {
    await page.goto("/games/" + game.slug);
    await expect(
      page.getByRole("group", { name: "Choose a content rating" }),
    ).toHaveCount(0);
    const cards = await (await request.get(deck(game.slug, "G"))).json();
    expect(cards.cards.length).toBeGreaterThanOrEqual(20);
    for (const r of ratings.slice(1))
      expect((await request.get(deck(game.slug, r))).status()).toBe(400);
  }
});

test("adult confirmation in settings returns an explicit locked choice to the same game", async ({
  page,
}) => {
  await login(page.request, "attest");
  await page.goto(gamePath);
  await button(page, "Account menu").waitFor();
  await rButton(page).click();
  await page.getByRole("link", { name: "Open account settings" }).click();
  const confirm = page.getByRole("button", { name: /^Confirm age/i });
  await expect(confirm).toBeDisabled();
  await page
    .getByRole("checkbox", { name: /I confirm I am 18 or older/i })
    .check();
  await confirm.click();
  await expect(page).toHaveURL(new RegExp("/games/" + slug));
  await expect(rButton(page)).toHaveAttribute("aria-pressed", "true");
  expect((await play(page)).status()).toBe(200);
  // No one-time request remains for a pasted URL or an ordinary new visit.
  await page.goto(gamePath + "?intent=after-dark");
  await expect(button(page, "G — Everyone")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

for (const [slug, opening] of [
  ["never-have-i-ever", []],
  ["most-likely-to", []],
  ["name-five", []],
  ["charades", ["Reveal"]],
  ["secret-missions", ["Start playing", "Reveal"]],
  ["20-questions", ["Reveal target"]],
] as const) {
  test(
    slug + " engine actually displays a card from the selected PG-13 bank",
    async ({ page }) => {
      await page.goto("/games/" + slug);
      await button(page, "PG-13 — Spicy").click();
      const fetched = await (await play(page)).json();
      expect(fetched.rating).toBe("PG-13");
      for (const label of opening) await button(page, label).click();
      const region = page.getByRole("region", { name: "Game in progress" });
      await expect(async () => {
        const text = (await region.innerText()).toLowerCase();
        expect(
          fetched.cards.some((c: { text: string }) =>
            text.includes(c.text.toLowerCase()),
          ),
        ).toBe(true);
      }).toPass({ timeout: 5000 });
    },
  );
}

test("guests can discover After Dark games without receiving a protected deck or losing public play", async ({
  page,
}) => {
  const seen: string[] = [];
  page.on("request", (req) => {
    const url = new URL(req.url());
    if (
      url.pathname.startsWith("/api/decks/") &&
      url.searchParams.get("rating") === "R"
    )
      seen.push(url.pathname);
  });
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "Find a game", exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Explore After Dark" }).click();
  await expect(page).toHaveURL(/\/after-dark$/);
  await expect(
    page.getByRole("heading", { name: /^After Dark/, level: 1 }),
  ).toBeVisible();
  const links = await page
    .locator("article.game-card a.card-link")
    .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("href")).sort());
  expect(links).toEqual(
    games
      .filter((g) => g.availableRatings.includes("R"))
      .map((g) => "/games/" + g.slug)
      .sort(),
  );
  await page.locator('a.card-link[href="/games/would-you-rather"]').click();
  await rButton(page).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect((await (await play(page)).json()).rating).toBe("G");
  expect(seen).toEqual([]);
});

test("a new account can return from its original game through email verification and age confirmation", async ({
  page,
}) => {
  const email = "player-" + randomUUID() + "@example.test";
  await page.goto(gamePath);
  await rButton(page).click();
  await page.getByRole("link", { name: "Create Free Account" }).click();
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByLabel("Confirm password").fill(password);
  await button(page, "Create account").click();
  await expect(
    page.getByRole("status").filter({ hasText: "Check your inbox" }),
  ).toBeVisible();
  await deny(page.request, 401);
  const emailed = await page.request.get(
    provider + "/mailbox?email=" + encodeURIComponent(email),
  );
  expect(emailed.status()).toBe(200);
  await page.goto((await emailed.json()).link);
  await expect(page).toHaveURL(
    /\/sign-in\?notice=verified&game=would-you-rather$/,
  );
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await button(page, "Sign in").click();
  await expect(page).toHaveURL(/\/account\?game=would-you-rather$/);
  await deny(page.request, 403);
  await page
    .getByRole("checkbox", { name: /I confirm I am 18 or older/i })
    .check();
  await page.getByRole("button", { name: /^Confirm age/i }).click();
  await expect(page).toHaveURL(new RegExp("/games/" + slug));
  await expect(rButton(page)).toHaveAttribute("aria-pressed", "true");
  expect((await play(page)).status()).toBe(200);
  await expect(page.locator(".round-rating")).toHaveAttribute(
    "data-rating",
    "R",
  );
});

test("two devices rebase favorite edits when their saves overlap", async ({ browser }) => {
  const first = await browser.newContext({baseURL:origin});
  const second = await browser.newContext({baseURL:origin});
  let release!: () => void;
  const resume = new Promise<void>(resolve => { release=resolve; });
  try {
    await login(first.request,"simultaneous");
    await login(second.request,"simultaneous");
    const a = await first.newPage();
    const b = await second.newPage();
    await Promise.all([a.goto("/games/name-five"),b.goto("/games/word-bomb")]);
    let started!: () => void;
    const pending = new Promise<void>(resolve => {started=resolve;});
    let held=false;
    const outcomes:number[]=[];
    a.on("response",res=>{
      if(res.url().endsWith("/api/account/preferences") && res.request().method()==="PUT") outcomes.push(res.status());
    });
    await a.route("**/api/account/preferences",async route=>{
      if(route.request().method()==="PUT" && !held){held=true;started();await resume;}
      await route.continue();
    });
    await button(a,"Save Name Five to favorites").click();
    await pending;
    const secondSave=b.waitForResponse(r=>r.url().endsWith("/api/account/preferences") && r.request().method()==="PUT");
    await button(b,"Save Word Bomb to favorites").click();
    expect((await secondSave).status()).toBe(200);
    release();
    await expect.poll(()=>outcomes).toEqual([409,200]);
    const saved=await a.request.get("/api/account/preferences");
    expect(saved.status()).toBe(200);
    expect((await saved.json()).favorites.sort()).toEqual(["name-five","word-bomb"]);
  } finally { release();await first.close(); await second.close(); }
});
