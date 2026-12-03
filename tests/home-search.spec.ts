import { expect, test, type Page } from "@playwright/test";
import { games } from "../src/lib/registry";
import type { Rating } from "../src/lib/ratings";

const cards = (page: Page) => page.locator("article.game-card");
const search = (page: Page) => page.getByRole("searchbox", { name: "Search games" });
const playerControl = (page: Page) =>
  page.getByRole("combobox", { name: "Recommended player count" });
const ratingControl = (page: Page) =>
  page.getByRole("combobox", { name: "Content rating" });
const playerChip = (page: Page) =>
  page.getByRole("button", { name: "Remove player count filter" });
const categoryChip = (page: Page) =>
  page.getByRole("button", { name: "Remove category filter" });
const ratingChip = (page: Page) =>
  page.getByRole("button", { name: "Remove rating filter" });

async function expectGameLinks(page: Page, slugs: string[]) {
  const links = cards(page).locator("a.card-link");
  await expect(links).toHaveCount(slugs.length);
  const actual = await links.evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("href")).sort(),
  );
  expect(actual).toEqual(slugs.map((slug) => `/games/${slug}`).sort());
}

function eligibleFor(category: string, players: number, rating: Rating | "" = "PG-13") {
  return games
    .filter(
      (game) =>
        (!category || game.category === category) &&
        (!rating || game.availableRatings.includes(rating)) &&
        (!players ||
          (players >= game.min &&
            players >= game.players[0] &&
            players <= game.players[1])),
    )
    .map((game) => game.slug);
}

test("home search finds full and partial titles in place and clears the input", async ({ page }) => {
  await page.goto("/");
  await expect(cards(page)).toHaveCount(8);

  await search(page).fill("  WOULD-you, rather!  ");
  await search(page).press("Enter");
  await expect(cards(page).locator("a.card-link").first()).toHaveAttribute(
    "href",
    "/games/would-you-rather",
  );
  await expect(page).toHaveURL(/\/$/);

  await search(page).fill("never have i");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(cards(page).getByRole("heading", { name: "Never Have I Ever" })).toBeVisible();

  await page.getByRole("button", { name: "Clear search", exact: true }).click();
  await expect(search(page)).toHaveValue("");
  await expect(cards(page)).toHaveCount(8);
  await expect(page.getByRole("heading", { name: /Featured games/ })).toBeVisible();
});

test("home applies equivalent requests and keeps chips and manual filters synchronized", async ({ page }) => {
  await page.goto("/");
  await ratingControl(page).selectOption("PG-13");
  const expected = eligibleFor("Word games", 5);

  for (const query of [
    "give me 5 player word games",
    "word games for 5 players",
    "show me word games for five people",
  ]) {
    await search(page).fill(query);
    await search(page).press("Enter");
    await expectGameLinks(page, expected);
    await expect(page.locator(".result-count")).toContainText(`${expected.length} games`);
    await expect(playerControl(page)).toHaveValue("5");
    await expect(playerChip(page)).toContainText("5");
    await expect(categoryChip(page)).toContainText("Word games");
    await expect(ratingChip(page)).toContainText("PG-13");
  }

  await search(page).fill("word games for 2 players");
  await search(page).press("Enter");
  await expectGameLinks(page, eligibleFor("Word games", 2));
  await expect(playerChip(page)).toHaveCount(1);
  await expect(playerChip(page)).toContainText("2");
  await expect(ratingControl(page)).toHaveValue("PG-13");

  await playerChip(page).click();
  await expect(playerChip(page)).toHaveCount(0);
  await expect(playerControl(page)).toHaveValue("0");
  await expectGameLinks(page, eligibleFor("Word games", 0));

  await playerControl(page).selectOption("3");
  await page.getByRole("button", { name: "People", exact: true }).click();
  await expectGameLinks(page, eligibleFor("People", 3));
  await expect(playerChip(page)).toContainText("3");
  await expect(categoryChip(page)).toContainText("People");
  await expect(ratingChip(page)).toContainText("PG-13");

  await categoryChip(page).click();
  await expect(categoryChip(page)).toHaveCount(0);
  await expect(page.getByRole("button", { name: "All categories", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expectGameLinks(page, eligibleFor("", 3));

  await ratingChip(page).click();
  await expect(ratingChip(page)).toHaveCount(0);
  await expect(ratingControl(page)).toHaveValue("");
  await expect(playerChip(page)).toContainText("3");
  await expectGameLinks(page, eligibleFor("", 3, ""));

  await page.locator(".result-count").getByRole("button", { name: "Clear filters" }).click();
  await expect(search(page)).toHaveValue("");
  await expect(playerControl(page)).toHaveValue("0");
  await expect(playerChip(page)).toHaveCount(0);
  await expect(categoryChip(page)).toHaveCount(0);
  await expect(ratingChip(page)).toHaveCount(0);
  await expect(cards(page)).toHaveCount(8);
});

test("mobile search preserves unsupported requests and distinguishes quantities from player counts", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const submit = page.getByRole("button", { name: "Search", exact: true });

  await search(page).fill("show me puzzles for two people");
  await submit.click();
  const puzzles = games.filter((game) => game.category === "Puzzles").map((game) => game.slug);
  await expectGameLinks(page, puzzles);
  await expect(playerChip(page)).toContainText("2");
  await expect(categoryChip(page)).toContainText("Puzzles");
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.locator(".result-count").getByRole("button", { name: "Clear filters" }).click();

  await search(page).fill("give me 5 card games");
  await submit.click();
  await expect(cards(page)).toHaveCount(0);
  await expect(playerChip(page)).toHaveCount(0);
  await expect(categoryChip(page)).toHaveCount(0);
  await expect(page.getByText(/card games.*(?:categor|catalog)|no category.*card games/i)).toBeVisible();

  await search(page).fill("give me 5-player card games");
  await submit.click();
  await expect(cards(page)).toHaveCount(0);
  await expect(playerChip(page)).toContainText("5");
  await expect(page.locator(".result-count")).toContainText("0 games");
  await page.locator(".empty").getByRole("button", { name: "Clear filters" }).click();
  await expect(cards(page)).toHaveCount(8);
});

test("home R discovery filters metadata and leaves game access and rating selection alone", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (/^\/(?:api\/(?:decks|account)|auth)(?:\/|$)/.test(path)) requests.push(path);
  });

  await page.goto("/");
  await search(page).fill("R");
  await search(page).press("Enter");
  await expect(ratingChip(page)).toContainText("R");
  await expectGameLinks(
    page,
    games.filter((game) => game.availableRatings.includes("R")).map((game) => game.slug),
  );
  await cards(page).locator('a.card-link[href="/games/charades"]').click();
  await expect(page).toHaveURL(/\/games\/charades$/);
  await expect(page.locator('button[data-rating="G"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('button[data-rating="R"]')).toHaveAttribute("aria-pressed", "false");
  await expect(page.getByRole("link", { name: /^(sign in|sign up|create account)$/i })).toHaveCount(0);
  expect(requests).toEqual([]);
});
