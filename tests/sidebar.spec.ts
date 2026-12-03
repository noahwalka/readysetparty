import { expect, test, type Page } from "@playwright/test";

test.use({ locale: "en-US", timezoneId: "America/New_York" });

const navigation = (page: Page) =>
  page.getByRole("navigation", { name: "Main navigation" });
const historyCards = (page: Page) => page.locator(".history-page article.game-card");
const start = (page: Page) =>
  page.getByRole("button", { name: "Start game", exact: true });
const inProgress = (page: Page) =>
  page.getByRole("region", { name: "Game in progress" });

test("desktop sidebar shows the current destination and collapses into an accessible rail", async ({
  page,
}) => {
  await page.goto("/");
  const nav = navigation(page);
  for (const [name, href] of [
    ["Home", "/"],
    ["Game Library", "/games"],
    ["Favorites", "/favorites"],
    ["History", "/history"],
    ["Account", "/account"],
    ["Log in", "/sign-in"],
    ["Sign up", "/sign-up"],
  ]) {
    await expect(nav.getByRole("link", { name, exact: true })).toHaveAttribute("href", href);
  }
  await expect(nav.getByRole("link", { name: "Home", exact: true })).toHaveAttribute("aria-current", "page");

  const main = page.getByRole("main");
  const expanded = (await main.boundingBox())!.x;
  await page.getByRole("button", { name: "Collapse sidebar" }).click();
  const expand = page.getByRole("button", { name: "Expand sidebar" });
  await expect(expand).toHaveAttribute("aria-expanded", "false");
  await expect.poll(async () => (await main.boundingBox())!.x).toBeLessThan(expanded);
  const rail = await page.locator("#desktop-sidebar").boundingBox();
  expect((await main.boundingBox())!.x).toBeGreaterThanOrEqual(rail!.x + rail!.width);
  const favorites = nav.getByRole("link", { name: "Favorites", exact: true });
  await expect(favorites).toHaveAttribute("title", "Favorites");
  await favorites.click();
  await expect(page).toHaveURL(/\/favorites$/);
  await expect(favorites).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: "Home", exact: true })).not.toHaveAttribute("aria-current", "page");
  await expand.click();
  await expect(page.getByRole("button", { name: "Collapse sidebar" })).toHaveAttribute("aria-expanded", "true");
});

test.describe("mobile sidebar", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test("drawer handles keyboard focus, the backdrop, scroll lock and navigation", async ({
    page,
  }) => {
    await page.goto("/");
    const menu = page.getByRole("button", { name: "Open menu" });
    const drawer = page.getByRole("dialog", { name: "Menu" });
    const close = drawer.getByRole("button", { name: "Close menu" });
    await expect(navigation(page)).toHaveCount(0);

    await menu.tap();
    await expect(drawer).toBeVisible();
    await expect(close).toBeFocused();
    await expect(page.locator('button[aria-controls="mobile-sidebar"]')).toHaveAttribute("aria-expanded", "true");
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe("hidden");
    await page.keyboard.press("Tab");
    await expect(drawer.getByRole("link", { name: "Home", exact: true })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(menu).toBeFocused();
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe("hidden");

    await menu.tap();
    await page.touchscreen.tap(380, 420);
    await expect(drawer).toBeHidden();
    await expect(menu).toBeFocused();

    await menu.tap();
    await close.tap();
    await expect(drawer).toBeHidden();
    await expect(menu).toBeFocused();

    await menu.tap();
    await drawer.getByRole("link", { name: "History", exact: true }).tap();
    await expect(page).toHaveURL(/\/history$/);
    await expect(drawer).toBeHidden();
    await expect(menu).toBeFocused();
    await menu.tap();
    await expect(drawer.getByRole("link", { name: "History", exact: true })).toHaveAttribute("aria-current", "page");
  });

  test("the heart saves without opening a game and stays synchronized across pages", async ({
    page,
  }) => {
    const deckRequests: string[] = [];
    page.on("request", (request) => {
      if (new URL(request.url()).pathname.startsWith("/api/decks/"))
        deckRequests.push(request.url());
    });
    await page.goto("/");
    const add = page.getByRole("button", { name: "Add Most Likely To to favorites" });
    const remove = page.getByRole("button", { name: "Remove Most Likely To from favorites" });
    await expect(add).toHaveAttribute("aria-pressed", "false");
    await add.tap();
    await expect(remove).toHaveAttribute("aria-pressed", "true");
    await expect(page).toHaveURL(/\/$/);
    expect(deckRequests).toEqual([]);

    await page.getByRole("searchbox", { name: "Search games" }).fill("Most Likely To");
    await expect(page.getByRole("region", { name: "Search results" }).getByRole("button", {
      name: "Remove Most Likely To from favorites",
    })).toHaveAttribute("aria-pressed", "true");

    await page.getByRole("button", { name: "Open menu" }).tap();
    await navigation(page).getByRole("link", { name: "Favorites", exact: true }).tap();
    await expect(page).toHaveURL(/\/favorites$/);
    await expect(remove).toHaveAttribute("aria-pressed", "true");
    await page.reload();
    await expect(remove).toHaveAttribute("aria-pressed", "true");
    await page.locator('article.game-card a.card-link[href="/games/most-likely-to"]').tap();
    await expect(page).toHaveURL(/\/games\/most-likely-to$/);
    await expect(remove).toBeVisible();
    await remove.tap();
    await expect(add).toHaveAttribute("aria-pressed", "false");
    await expect(start(page)).toBeVisible();
    await expect(inProgress(page)).toHaveCount(0);
    expect(deckRequests).toEqual([]);
    await page.goto("/favorites");
    await expect(page.getByRole("heading", { name: "Your favorites live here" })).toBeVisible();
  });
});

test("only a successful start adds a timestamped play; refresh preserves it", async ({
  page,
}) => {
  const playedAt = "2026-06-02T18:42:00.000Z";
  await page.clock.setFixedTime(new Date(playedAt));
  await page.goto("/games/never-have-i-ever");
  await page.getByRole("button", { name: "Add Never Have I Ever to favorites" }).click();
  await page.goto("/history");
  const empty = page.getByRole("heading", { name: "Your game nights start here" });
  await expect(empty).toBeVisible();
  const deckUrl = "**/api/decks/**";
  await page.route(deckUrl, (route) => route.fulfill({ status: 503, body: "Unavailable" }));
  await page.goto("/games/never-have-i-ever");
  await start(page).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "Couldn’t open this deck",
  );
  await page.goto("/history");
  await expect(empty).toBeVisible();
  await page.unroute(deckUrl);

  await page.goto("/games/never-have-i-ever");
  await start(page).click();
  await expect(inProgress(page)).toBeVisible();
  await expect(navigation(page)).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  await page.clock.setFixedTime(new Date("2026-06-02T18:44:00.000Z"));
  await page.reload();
  await expect(start(page)).toBeVisible();
  await page.goto("/history");
  const cards = historyCards(page);
  const time = cards.locator("time");
  await expect(cards).toHaveCount(1);
  await expect(time).toHaveAttribute("datetime", playedAt);
  await expect(time.getByText("Last played today at 2:42 PM")).toBeVisible();
  await expect(time).toHaveAttribute("title", /June 2, 2026.*2:42 PM/);
  await page.reload();
  await expect(time).toHaveAttribute("datetime", playedAt);
});

test("replays update one history entry, sort it first and leave favorites intact on clear", async ({
  page,
}) => {
  const yesterday = "2026-06-01T18:42:00.000Z";
  const today = "2026-06-02T18:43:00.000Z";
  const again = "2026-06-02T18:44:00.000Z";
  await page.clock.setFixedTime(new Date(yesterday));
  await page.goto("/games/never-have-i-ever");
  await page.getByRole("button", { name: "Add Never Have I Ever to favorites" }).click();
  await page.getByRole("button", { name: /^R — / }).click();
  await start(page).click();
  await expect(inProgress(page)).toBeVisible();

  await page.clock.setFixedTime(new Date(today));
  await page.goto("/games/name-five");
  await start(page).click();
  await expect(inProgress(page)).toBeVisible();
  await page.goto("/history");
  const cards = historyCards(page);
  const titles = cards.getByRole("heading");
  await expect(titles).toHaveText(["Name Five", "Never Have I Ever"]);
  const earlier = cards.filter({ has: page.getByRole("heading", { name: "Never Have I Ever", exact: true }) });
  await expect(earlier.getByText("Last played yesterday at 2:42 PM")).toBeVisible();
  await earlier.getByText("Play again", { exact: true }).click();
  await expect(page).toHaveURL(/\/games\/never-have-i-ever$/);
  await expect(page.getByRole("button", { name: /^G — / })).toHaveAttribute("aria-pressed", "true");
  await expect(inProgress(page)).toHaveCount(0);

  await page.clock.setFixedTime(new Date(again));
  await start(page).click();
  await expect(inProgress(page)).toBeVisible();
  await page.goto("/history");
  await expect(titles).toHaveText(["Never Have I Ever", "Name Five"]);
  await expect(cards.first().locator("time")).toHaveAttribute("datetime", again);
  await expect(cards.first().getByText("Last played just now")).toBeVisible();
  await expect(cards.first().getByRole("button", { name: "Remove Never Have I Ever from favorites" })).toHaveAttribute("aria-pressed", "true");

  const clear = page.getByRole("button", { name: "Clear history", exact: true });
  const confirmation = page.getByRole("dialog", { name: "Clear your play history?" });
  await clear.click();
  await confirmation.getByRole("button", { name: "Cancel" }).click();
  await expect(cards).toHaveCount(2);
  await clear.click();
  await confirmation.getByRole("button", { name: "Confirm clear history" }).click();
  await expect(page.getByRole("heading", { name: "Your game nights start here" })).toBeVisible();
  await page.reload();
  await expect(cards).toHaveCount(0);
  await page.goto("/favorites");
  await expect(page.getByRole("button", { name: "Remove Never Have I Ever from favorites" })).toHaveAttribute("aria-pressed", "true");
});

test("legacy recently played slugs do not receive made-up history times", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("ready-set-party:v1", JSON.stringify({
      favorites: ["name-five"],
      recent: ["name-five"],
    }));
  });
  await page.goto("/history");
  await expect(page.getByRole("heading", { name: "Your game nights start here" })).toBeVisible();
  await expect(historyCards(page)).toHaveCount(0);
  await page.goto("/favorites");
  await expect(page.getByRole("button", { name: "Remove Name Five from favorites" })).toHaveAttribute("aria-pressed", "true");
});
