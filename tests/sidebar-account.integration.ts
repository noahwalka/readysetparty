import { expect, test, type Page, type Route } from "@playwright/test";

const guestNewer = "2024-01-04T12:00:00.000Z";
const guestOlder = "2024-01-01T12:00:00.000Z";
const accountNewer = "2024-01-03T12:00:00.000Z";
const laterGuestPlay = "2024-01-05T12:00:00.000Z";
const password = "Fixture-only-passphrase!";
const mergedFavorites = ["charades", "most-likely-to", "name-five"];
const editedFavorites = ["charades", "name-five"];
const updatedFavorites = [...editedFavorites, "word-bomb"];
const expectedHistory = [
  { slug: "name-five", lastPlayedAt: guestNewer },
  { slug: "charades", lastPlayedAt: accountNewer },
];
const updatedHistory = [
  { slug: "charades", lastPlayedAt: laterGuestPlay },
  { slug: "name-five", lastPlayedAt: guestNewer },
];

async function signIn(page: Page, local: string, displayName: string) {
  await page.goto("/sign-in");
  await page.getByLabel("Email address").fill(`${local}@example.test`);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await expect(page).toHaveURL(/\/account$/);
  await expect(page.getByRole("heading", { name: displayName, exact: true })).toBeVisible();
}

async function signOut(page: Page) {
  if (new URL(page.url()).pathname !== "/account") await page.goto("/account");
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await expect(page.getByRole("button", { name: /sign(?:ing)? out/i })).toHaveCount(0);
  await expect.poll(async () => (await page.request.get("/api/account/library")).status()).toBe(401);
}

async function guestLibrary(page: Page) {
  return page.evaluate(() => {
    const data = JSON.parse(localStorage.getItem("ready-set-party:v1") || "{}");
    return { favorites: data.favorites, history: data.history };
  });
}

async function accountLibrary(page: Page) {
  const response = await page.request.get("/api/account/library");
  expect(response.ok()).toBe(true);
  const { library } = await response.json();
  return { favorites: [...library.favorites].sort(), history: library.history };
}

async function expectFavorites(page: Page, slugs: string[]) {
  const links = page.locator("article.game-card a.card-link");
  await expect(links).toHaveCount(slugs.length);
  expect(await links.evaluateAll((items) => items.map((item) => item.getAttribute("href")).sort()))
    .toEqual(slugs.map((slug) => `/games/${slug}`).sort());
}

async function startWithClock(page: Page, slug: string, clock: string) {
  await page.clock.setFixedTime(new Date(clock));
  await page.goto(`/games/${slug}`);
  await page.getByRole("button", { name: "Start game", exact: true }).click();
  await expect(page.getByRole("region", { name: "Game in progress" })).toBeVisible();
}

async function holdFavoriteWrites(page: Page) {
  const endpoint = "**/api/account/library";
  let signalStarted!: () => void;
  let release!: () => void;
  const started = new Promise<void>((resolve) => { signalStarted = resolve; });
  const held = new Promise<void>((resolve) => { release = resolve; });
  async function handle(route: Route) {
    if (route.request().postDataJSON()?.action === "favorite") {
      signalStarted();
      await held;
    }
    await route.continue();
  }
  await page.route(endpoint, handle);
  return { started, release, restore: () => page.unroute(endpoint, handle) };
}

test("guest saves merge once across retries and account scopes stay separate", async ({ page, context, browser, baseURL }) => {
  await page.goto("/games/most-likely-to");
  await page.getByRole("button", { name: "Add Most Likely To to favorites" }).click();
  await startWithClock(page, "charades", guestOlder);
  await page.clock.setFixedTime(new Date(guestNewer));
  await page.goto("/games/name-five");
  await page.getByRole("button", { name: "Add Name Five to favorites" }).click();
  await page.getByRole("button", { name: "Start game", exact: true }).click();
  await expect(page.getByRole("region", { name: "Game in progress" })).toBeVisible();
  await page.clock.setFixedTime(new Date());

  const originalGuest = {
    favorites: ["most-likely-to", "name-five"],
    history: [
      { slug: "name-five", lastPlayedAt: guestNewer },
      { slug: "charades", lastPlayedAt: guestOlder },
    ],
  };
  expect(await guestLibrary(page)).toEqual(originalGuest);

  let lostMergeId: string | undefined;
  await page.route("**/api/account/library", async (route) => {
    const request = route.request().postDataJSON();
    if (!lostMergeId && request?.action === "merge") {
      lostMergeId = request.mergeId;
      const response = await route.fetch();
      expect(response.ok()).toBe(true);
      await route.abort("failed");
      return;
    }
    await route.continue();
  });
  await signIn(page, "merge-owner", "Fixture Merge Owner");
  await expect(page.getByText(/Couldn’t transfer guest saves/)).toBeVisible();
  expect(lostMergeId).toBeTruthy();
  expect(await guestLibrary(page)).toEqual(originalGuest);
  expect(await accountLibrary(page)).toEqual({ favorites: mergedFavorites, history: expectedHistory });

  const separateBrowser = await browser.newContext({ baseURL });
  try {
    const newPage = await separateBrowser.newPage();
    await signIn(newPage, "merge-owner", "Fixture Merge Owner");
    await newPage.goto("/favorites");
    await expectFavorites(newPage, mergedFavorites);
    await newPage.goto("/history");
    const historyCards = newPage.locator("article.game-card");
    await expect(historyCards).toHaveCount(2);
    await expect(historyCards.nth(0).locator("time")).toHaveAttribute("datetime", guestNewer);
    await expect(historyCards.nth(1).locator("time")).toHaveAttribute("datetime", accountNewer);
    await expect(historyCards.nth(1).getByRole("link", { name: /Play again/ })).toHaveAttribute("href", "/games/charades");

    // The account can change on another device between a committed merge and its retry.
    await newPage.goto("/favorites");
    await newPage.getByRole("button", { name: "Remove Most Likely To from favorites" }).click();
    await expect.poll(async () => (await accountLibrary(newPage)).favorites).toEqual(editedFavorites);

    // New guest changes can accumulate while the old merge still needs acknowledgement.
    await signOut(page);
    expect(await guestLibrary(page)).toEqual(originalGuest);
    await page.goto("/games/word-bomb");
    await page.getByRole("button", { name: "Add Word Bomb to favorites" }).click();
    await startWithClock(page, "charades", laterGuestPlay);
    await page.clock.setFixedTime(new Date());
    expect(await guestLibrary(page)).toEqual({
      favorites: [...originalGuest.favorites, "word-bomb"],
      history: updatedHistory,
    });

    const mergeRetry = page.waitForResponse((response) =>
      new URL(response.url()).pathname === "/api/account/library" &&
      response.request().postDataJSON()?.action === "merge" &&
      response.request().postDataJSON()?.mergeId === lostMergeId,
    );
    const newerMerge = page.waitForResponse((response) =>
      new URL(response.url()).pathname === "/api/account/library" &&
      response.request().postDataJSON()?.action === "merge" &&
      response.request().postDataJSON()?.mergeId !== lostMergeId,
    );
    await signIn(page, "merge-owner", "Fixture Merge Owner");
    expect((await mergeRetry).ok()).toBe(true);
    const newReceipt = await newerMerge;
    expect(newReceipt.ok()).toBe(true);
    expect(newReceipt.request().postDataJSON().library).toEqual({
      favorites: ["word-bomb"],
      history: [{ slug: "charades", lastPlayedAt: laterGuestPlay }],
    });
    await expect.poll(() => guestLibrary(page)).toEqual({ favorites: [], history: [] });
    await page.goto("/favorites");
    await expectFavorites(page, updatedFavorites);

    const otherTab = await context.newPage();
    await otherTab.goto("/favorites");
    await expectFavorites(otherTab, updatedFavorites);
    await signOut(page);
    await expectFavorites(otherTab, []);
    await signIn(page, "other-owner", "Fixture Other Owner");
    await page.goto("/favorites");
    await expectFavorites(page, []);
    await page.goto("/history");
    await expect(page.getByRole("heading", { name: "Your game nights start here" })).toBeVisible();
    expect(await accountLibrary(newPage)).toEqual({ favorites: updatedFavorites, history: updatedHistory });

    const { owner } = await (await newPage.request.get("/api/account/library")).json();
    const mismatchedWrite = await page.request.post("/api/account/library", {
      headers: { Origin: new URL(page.url()).origin },
      data: { owner, action: "clear-history" },
    });
    expect(mismatchedWrite.status()).toBe(409);
    expect((await accountLibrary(newPage)).history).toEqual(updatedHistory);

    await newPage.goto("/history");
    await newPage.getByRole("button", { name: "Clear history", exact: true }).click();
    const confirmation = newPage.getByRole("dialog", { name: "Clear your play history?" });
    await confirmation.getByRole("button", { name: "Confirm clear history" }).click();
    await expect(confirmation).toBeHidden();
    expect(await accountLibrary(newPage)).toEqual({ favorites: updatedFavorites, history: [] });
  } finally {
    await separateBrowser.close();
  }
});

test("a failed save rolls back and a same-account recheck preserves the pending retry", async ({ page, context }) => {
  await signIn(page, "failed-write", "Fixture Failed Write");
  await page.goto("/games/word-bomb");
  const add = page.getByRole("button", { name: "Add Word Bomb to favorites" });
  const remove = page.getByRole("button", { name: "Remove Word Bomb from favorites" });
  await expect(add).toBeEnabled();

  const rejected = await holdFavoriteWrites(page);
  try {
    await add.click();
    await expect(remove).toHaveAttribute("aria-pressed", "true");
  } finally {
    rejected.release();
  }
  await expect(page.getByText(/Couldn’t save that change to your account/)).toBeVisible();
  await expect(add).toHaveAttribute("aria-pressed", "false");
  expect((await accountLibrary(page)).favorites).toEqual([]);
  await rejected.restore();

  const retry = await holdFavoriteWrites(page);
  try {
    await add.click();
    await retry.started;
    await expect(remove).toHaveAttribute("aria-pressed", "true");
    const recheck = page.waitForResponse((response) =>
      new URL(response.url()).pathname === "/api/account/session" && response.ok(),
    );
    const secondTab = await context.newPage();
    await secondTab.goto("/account");
    await expect(secondTab.getByRole("heading", { name: "Fixture Failed Write" })).toBeVisible();
    expect((await (await recheck).json()).account.email).toBe("failed-write@example.test");
    await expect(remove).toBeEnabled();
  } finally {
    retry.release();
  }
  await expect.poll(async () => (await accountLibrary(page)).favorites).toEqual(["word-bomb"]);
  await retry.restore();
  await page.reload();
  await expect(remove).toHaveAttribute("aria-pressed", "true");
});
