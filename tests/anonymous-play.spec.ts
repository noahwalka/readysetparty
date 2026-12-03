import { expect, test, type Page } from "@playwright/test";
import { games } from "../src/lib/registry";
import { type Rating } from "../src/lib/ratings";

type DeliveredCard = { id: string; text: string; gameId: string; rating: Rating };

async function enterRound(page: Page, slug: string, rating: Rating, replay = false) {
  const [response] = await Promise.all([
    page.waitForResponse((r) => {
      const url = new URL(r.url());
      return url.pathname === `/api/decks/${slug}` && url.searchParams.get("rating") === rating;
    }),
    page.getByRole("button", { name: replay ? "Play again" : "Start game", exact: true }).click(),
  ]);
  expect(response.status()).toBe(200);
  const payload = await response.json() as { gameId: string; rating: Rating; cards: DeliveredCard[] };
  expect(payload.gameId).toBe(slug);
  expect(payload.rating).toBe(rating);
  expect(payload.cards.length).toBeGreaterThan(0);
  expect(payload.cards.every((c) => c.gameId === slug && c.rating === rating)).toBe(true);
  await expect(page.getByRole("region", { name: "Game in progress" })).toBeVisible();
  return payload.cards;
}

async function expectDeliveredCard(page: Page, cards: DeliveredCard[]) {
  // Compare in memory so a failure doesn't put a whole audience's deck in the report.
  const live = page.getByRole("region", { name: "Game in progress" });
  await expect.poll(async () => {
    const shown = (await live.innerText()).toLowerCase();
    return cards.some((c) => shown.includes(c.text.toLowerCase()));
  }).toBe(true);
}

for (const [slug, opening] of [
  ["never-have-i-ever", []],
  ["most-likely-to", []],
  ["name-five", []],
  ["charades", ["Reveal"]],
  ["secret-missions", ["Start playing", "Reveal"]],
  ["20-questions", ["Reveal target"]],
] as const) {
  test(`${slug} displays a real card from its selected PG-13 pack`, async ({ page }) => {
    await page.goto("/games/" + slug);
    await page.locator('button[data-rating="PG-13"]').click();
    const cards = await enterRound(page, slug, "PG-13");
    for (const name of opening) await page.getByRole("button", { name, exact: true }).click();
    await expectDeliveredCard(page, cards);
  });
}

test("all four ratings work anonymously, R replays, and only the safe preference survives reload", async ({ page }) => {
  const slug = "never-have-i-ever";
  const requests: string[] = [];
  page.on("request", (req) => {
    const url = new URL(req.url());
    if (url.pathname.startsWith("/api/decks/")) requests.push(url.searchParams.get("rating") || "");
    if (/^\/(?:api\/account|auth)(?:\/|$)/.test(url.pathname)) requests.push("unexpected-account-request");
  });
  // Even an old shared link must not turn on a sensitive deck by itself.
  await page.goto(`/games/${slug}?intent=after-dark`);
  await expect(page.locator('button[data-rating="G"]')).toHaveAttribute("aria-pressed", "true");

  for (const rating of ["G", "PG", "PG-13", "R"] as const) {
    await page.locator(`button[data-rating="${rating}"]`).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    const cards = await enterRound(page, slug, rating);
    await expectDeliveredCard(page, cards);
    if (rating !== "R") await page.getByRole("button", { name: "Change rating" }).click();
  }
  await page.getByRole("button", { name: "Finish game" }).click();
  const replay = await enterRound(page, slug, "R", true);
  await expectDeliveredCard(page, replay);
  await page.reload();
  await expect(page.locator('button[data-rating="PG-13"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('button[data-rating="R"]')).toHaveAttribute("aria-pressed", "false");
  expect(requests).toEqual(["G", "PG", "PG-13", "R", "R"]);
});

test("saved games belong to the current browser even without cookies", async ({ page, browser }) => {
  await page.goto("/games/would-you-rather");
  await page.getByRole("button", { name: "Add Would You Rather to favorites" }).click();
  await page.context().clearCookies();
  await page.goto("/favorites");
  await expect(page.locator('a.card-link[href="/games/would-you-rather"]')).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: "Remove Would You Rather from favorites" })).toHaveAttribute("aria-pressed", "true");

  const separate = await browser.newContext({ baseURL: new URL(page.url()).origin });
  try {
    const guest = await separate.newPage();
    await guest.goto("/favorites");
    await expect(guest.locator('a.card-link[href="/games/would-you-rather"]')).toHaveCount(0);
  } finally {
    await separate.close();
  }
});

test("After Dark discovery shows exactly eligible games before an audience is selected", async ({ page }) => {
  const rRequests: string[] = [];
  page.on("request", (r) => {
    const url = new URL(r.url());
    if (url.pathname.startsWith("/api/decks/") && url.searchParams.get("rating") === "R") {
      rRequests.push(url.pathname);
    }
  });
  await page.goto("/after-dark");
  await expect(page.getByRole("heading", { level: 1, name: /After Dark/i })).toBeVisible();
  const links = page.locator("article.game-card a.card-link");
  const targets = games.filter((g) => g.availableRatings.includes("R")).map((g) => "/games/" + g.slug).sort();
  await expect(links).toHaveCount(targets.length);
  expect(await links.evaluateAll((nodes) => nodes.map((n) => n.getAttribute("href")).sort())).toEqual(targets);
  await page.locator('a.card-link[href="/games/charades"]').click();
  await expect(page.locator('button[data-rating="G"]')).toHaveAttribute("aria-pressed", "true");
  expect(rRequests).toEqual([]);
});

test("unconfigured account routes explain guest storage without reviving the old access gate", async ({ page, request }) => {
  const pagePaths = ["/account", "/account/reset", "/sign-in", "/sign-up", "/forgot-password"];
  for (const path of pagePaths) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.getByRole("heading", { name: "Account sign-in is unavailable here" })).toBeVisible();
    await expect(page.getByText("Your favorites and play history stay in this browser.")).toBeVisible();
    await expect(page.locator('input[type="password"], input[autocomplete="email"]')).toHaveCount(0);
  }
  const session = await request.get("/api/account/session");
  expect(session.ok()).toBe(true);
  expect(await session.json()).toMatchObject({ account: null, authConfigured: false });
  expect((await request.get("/api/account/library")).status()).toBe(503);
  expect((await request.post("/api/account/login", { data: {} })).status()).toBe(503);
  for (const [action, method] of [
    ["preferences", "PUT"], ["adult", "POST"], ["delete", "POST"],
  ]) {
    const result = await request.fetch("/api/account/" + action, { method, maxRedirects: 0 });
    expect([404, 405, 410], action).toContain(result.status());
  }
});

test("the homepage Surprise Us control goes straight to a playable game", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^surprise us$/i }).click();
  await expect(page).toHaveURL(/\/games\/[a-z0-9-]+$/);
  await expect(page.getByRole("button", { name: "Start game", exact: true })).toBeVisible();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Home" }).click();
  await expect(page.getByRole("heading", { level: 1, name: /less scrolling.*more laughing/i })).toBeVisible();
});
