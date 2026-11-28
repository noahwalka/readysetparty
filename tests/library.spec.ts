import { test, expect } from "@playwright/test";

test("library exposes every unique game route and the eight featured cards link into it", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("article.game-card a.card-link")).toHaveCount(8);
  const featured = await page
    .locator("article.game-card a.card-link")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  expect(featured).toHaveLength(8);
  expect(featured).toEqual(
    expect.arrayContaining([
      "/games/would-you-rather",
      "/games/most-likely-to",
      "/games/never-have-i-ever",
      "/games/truth-or-dare",
      "/games/charades",
      "/games/name-five",
      "/games/categories",
      "/games/bad-answers-only",
    ]),
  );
  await page.getByRole("link", { name: /find a game/i }).click();
  const library = page.locator("article.game-card a.card-link");
  await expect(library).toHaveCount(80);
  const hrefs = await library.evaluateAll((links) =>
    links.map((link) => link.getAttribute("href")),
  );
  expect(new Set(hrefs).size).toBe(80);
  expect(hrefs.every((path) => /^\/games\/[a-z0-9-]+$/.test(path ?? ""))).toBe(
    true,
  );
  const drawing = page.locator("article.game-card").filter({
    has: page.getByRole("heading", { name: "Draw and Guess", exact: true }),
  });
  await expect(
    drawing.getByText("Paper and pens", { exact: true }),
  ).toBeVisible();
});

test("category and game pages survive a refresh and unknown slugs return HTTP 404", async ({
  page,
}) => {
  await page.goto("/categories/people");
  await expect(page.locator("article.game-card")).toHaveCount(10);
  await page.reload();
  await expect(page.locator("article.game-card")).toHaveCount(10);
  await page.locator('a.card-link[href="/games/most-likely-to"]').click();
  await expect(page).toHaveURL(/\/games\/most-likely-to$/);
  await page.reload();
  await expect(
    page.getByRole("heading", { level: 1, name: "Most Likely To" }),
  ).toBeVisible();
  for (const badPath of [
    "/games/toaster-trampoline-unknown",
    "/categories/toaster-trampoline-unknown",
    "/unknown-room",
  ]) {
    const response = await page.goto(badPath);
    expect(response?.status(), badPath).toBe(404);
    await expect(page.getByRole("main")).toBeVisible();
  }
});

test("corrupt local data recovers and disabled storage keeps favorite actions usable in the tab", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() =>
    localStorage.setItem("ready-set-party:v1", '{ "broken'),
  );
  await page.goto("/games");
  await expect(page.locator("article.game-card")).toHaveCount(80);
  await page.evaluate(() => {
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      get() {
        throw new DOMException("Storage unavailable", "SecurityError");
      },
    });
  });
  const save = page.getByRole("button", {
    name: "Save Most Likely To to favorites",
    exact: true,
  });
  await save.click();
  const remove = page.getByRole("button", {
    name: "Remove Most Likely To from favorites",
    exact: true,
  });
  await expect(remove).toHaveAttribute("aria-pressed", "true");
  await remove.click();
  await expect(save).toHaveAttribute("aria-pressed", "false");
  expect(errors).toEqual([]);
});

test("search, category, recommended players, and favorites intersect; random uses that result", async ({
  page,
}) => {
  await page.goto("/games");
  const size = page.getByRole("combobox", { name: "Recommended player count" });
  const cards = page.locator("article.game-card");
  await page.getByRole("button", { name: "People", exact: true }).click();
  await expect(cards).toHaveCount(10);
  await size.selectOption("2");
  await expect(cards).toHaveCount(1);
  await expect(cards.getByRole("heading")).toHaveText("Think Alike");
  await page
    .getByRole("button", { name: "Save Think Alike to favorites" })
    .click();
  await page.getByRole("button", { name: "Favorites", exact: true }).click();
  await page.getByRole("searchbox", { name: "Search games" }).fill("think");
  await expect(cards).toHaveCount(1);
  await page.getByRole("button", { name: "Surprise us" }).click();
  await expect(page).toHaveURL(/\/games\/think-alike$/);
  await page.goto("/games");
  await expect(size).toHaveValue("2");
  await page
    .getByRole("searchbox", { name: "Search games" })
    .fill("a completely unknown game");
  await expect(
    page.getByRole("heading", { name: "No matching games" }),
  ).toBeVisible();
  await expect(cards).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Surprise us" }),
  ).toBeDisabled();
  await page
    .locator(".empty")
    .getByRole("button", { name: "Clear filters" })
    .click();
  await expect(cards).toHaveCount(80);
  await expect(size).toHaveValue("0");
});

test("saved favorites and recent games survive refresh, and a confirmed reset clears both", async ({
  page,
}) => {
  await page.goto("/games/most-likely-to");
  await page
    .getByRole("button", { name: "Save Most Likely To to favorites" })
    .click();
  await page.getByRole("button", { name: "Start game" }).click();
  await expect(
    page.getByRole("region", { name: "Game in progress" }),
  ).toBeVisible();
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Recently played" }),
  ).toBeVisible();
  await page.goto("/favorites");
  const saved = page.locator("article.game-card");
  await expect(saved).toHaveCount(1);
  await page.reload();
  await expect(saved.getByRole("heading")).toHaveText("Most Likely To");
  await page.getByRole("button", { name: "Reset saved data" }).click();
  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(saved).toHaveCount(1);
  await page.getByRole("button", { name: "Reset saved data" }).click();
  await page.getByRole("button", { name: "Confirm reset" }).click();
  await expect(
    page.getByRole("heading", { name: "Your favorites start here" }),
  ).toBeVisible();
  await expect(saved).toHaveCount(0);
  await page.reload();
  await expect(saved).toHaveCount(0);
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Recently played" }),
  ).toHaveCount(0);
});
