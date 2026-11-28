import { expect, test, type Page } from "@playwright/test";
import { publicPacks } from "../src/content/ratings/catalog";
const button = (p: Page, name: string) =>
  p.getByRole("button", { name, exact: true });
async function play(page: Page, slug: string) {
  await page.goto("/games/" + slug);
  await button(page, "Start game").click();
}
test("dilemmas exhaust a filtered deck and reshuffle deliberately", async ({
  page,
}) => {
  await play(page, "would-you-rather");
  const response = await page.request.get(
    "/api/decks/would-you-rather?rating=G",
  );
  expect(response.ok()).toBe(true);
  const { cards: bank } = (await response.json()) as {
    cards: { text: string; group: string }[];
  };
  const opening = await page.locator(".social-choice h2").first().innerText();
  const openingCard = bank.find((card) => card.text === opening);
  expect(openingCard).toBeDefined();
  const expected =
    bank.filter((card) => card.group === "Imaginary").length -
    Number(openingCard?.group === "Imaginary");
  expect(expected).toBeGreaterThanOrEqual(19);
  await page.getByLabel("Dilemma category").selectOption("Imaginary");
  const cards = new Set<string>();
  while (
    (await button(page, "Next card").isVisible()) &&
    cards.size <= expected
  ) {
    const text = await page.locator(".social-options").innerText();
    expect(cards.has(text)).toBe(false);
    cards.add(text);
    await button(page, "Next card").click();
  }
  expect(cards.size).toBe(expected);
  await expect(
    page.getByRole("heading", { name: "Deck complete" }),
  ).toBeVisible();
  await button(page, "Reshuffle deck").click();
  await expect(page.locator(".social-options")).toBeVisible();
});
test("truth and dare support redraws and optional rotation", async ({
  page,
}) => {
  await play(page, "truth-or-dare");
  await button(page, "Track player turns").click();
  await button(page, "Start playing").click();
  await button(page, "Truth").click();
  await expect(page.locator(".social-play h2.prompt")).toHaveText(/\?$/);
  await button(page, "Skip").click();
  await expect(page.getByText("Your turn: Player 1")).toBeVisible();
  await button(page, "Dare").click();
  await expect(page.locator(".social-play h2.prompt")).not.toHaveText(/\?$/);
  await button(page, "Finish turn").click();
  await expect(page.getByText("Your turn: Player 2")).toBeVisible();
});
test("hot seat keeps its spotlight timer between three questions", async ({
  page,
}) => {
  await play(page, "hot-seat");
  await button(page, "Start playing").click();
  await button(page, "Use turn timer").click();
  await button(page, "Start timer").click();
  await button(page, "Next question").click();
  await expect(button(page, "Pause")).toBeVisible();
  await button(page, "Next question").click();
  await button(page, "Next player").click();
  await expect(
    page.getByText(/In the hot seat: Player 2 · Question 1/),
  ).toBeVisible();
  await expect(button(page, "Start timer")).toBeVisible();
});
test("judge can award, correct and undo a point before rotating", async ({
  page,
}) => {
  await play(page, "bad-answers-only");
  await button(page, "Start playing").click();
  await button(page, "Pick a winner").click();
  await expect(button(page, "Player 1")).toHaveCount(0);
  await button(page, "Player 2").click();
  await button(page, "Change winner").click();
  await button(page, "Player 3").click();
  await expect(
    page.getByRole("status").filter({ hasText: "Point to Player 3" }),
  ).toBeVisible();
  await page.locator("summary", { hasText: "Scores" }).click();
  await button(page, "Undo last award").click();
  await expect(
    page.getByText("Player 2: 1 point", { exact: true }),
  ).toBeVisible();
  await button(page, "Next judge").click();
  await expect(page.getByText("Round 2 · Judge: Player 2")).toBeVisible();
});
test("one-word story advances people without replacing the story", async ({
  page,
}) => {
  await play(page, "one-word-story");
  await button(page, "Start playing").click();
  const starter = await page.locator(".social-play h2.prompt").innerText();
  await button(page, "Word spoken · next player").click();
  await expect(page.getByText("Next word: Player 2")).toBeVisible();
  await expect(page.locator(".social-play h2.prompt")).toHaveText(starter);
  await button(page, "New story").click();
  await expect(page.locator(".social-play h2.prompt")).not.toHaveText(starter);
});
test("twister settings and referee controls affect a live turn", async ({
  page,
}) => {
  await play(page, "tongue-twister-showdown");
  await page.getByLabel("Difficulty").selectOption("Tricky");
  await page.getByLabel("Repetitions").selectOption("5");
  await expect(page.getByText("Say this line 5 times in a row.")).toBeVisible();
  await button(page, "Mark a slip").click();
  await expect(page.getByText("Round result: Mark a slip")).toBeVisible();
  await button(page, "Next card").click();
  await expect(button(page, "Clean reading")).toBeVisible();
});
test("forbidden interview reveals suggestions, times play and records a call", async ({
  page,
}) => {
  await play(page, "forbidden-word-interview");
  await expect(
    page.getByRole("heading", { name: "Forbidden words" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Ask the guest" }),
  ).toBeVisible();
  await button(page, "Start timer").click();
  await button(page, "Mark a forbidden word").click();
  await expect(
    page.getByText("Round result: Mark a forbidden word"),
  ).toBeVisible();
  await expect(page.getByRole("timer")).toHaveCount(0);
});

for (const [slug, selector, expected] of [
  ["this-or-that", ".social-choice", 2],
  ["rank-it", ".social-choice", 3],
  ["one-has-to-go", ".social-choice", 4],
  ["take-the-deal", ".social-catch", 1],
  ["never-have-i-ever", "h2.prompt", 1],
  ["defend-the-ridiculous", '[role="timer"]', 1],
  ["fake-movie-trailer", '[role="timer"]', 1],
  ["unpopular-opinions", "h2.prompt", 1],
  ["overrated-or-underrated", "h2.prompt", 1],
  ["finish-the-sentence", "h2.prompt", 1],
  ["story-curveball", "h2.prompt", 1],
] as const) {
  test(
    slug + " presents a complete round and advances to new content",
    async ({ page }) => {
      await play(page, slug);
      const session = page.locator(".social-play");
      await expect(session.locator(selector).first()).toBeVisible();
      const count = await session.locator(selector).count();
      if (slug === "rank-it") expect(count).toBeGreaterThanOrEqual(expected);
      else expect(count).toBe(expected);
      const before = await session
        .locator("h2,.social-choice,.social-catch")
        .allTextContents();
      await button(
        page,
        slug === "story-curveball" ? "Next twist" : "Next card",
      ).click();
      const after = await session
        .locator("h2,.social-choice,.social-catch")
        .allTextContents();
      expect(after).not.toEqual(before);
    },
  );
}
test("dialogue and straight-face rounds accept group decisions", async ({
  page,
}) => {
  for (const [slug, label] of [
    ["questions-only", "Mark a statement"],
    ["dont-laugh", "Stayed serious"],
  ]) {
    await play(page, slug);
    await button(page, label).click();
    await expect(page.getByText("Round result: " + label)).toBeVisible();
    await button(page, "Next card").click();
    await expect(button(page, label)).toBeVisible();
  }
});

test("a spicy truth or dare round draws both choices from the selected deck", async ({
  page,
}) => {
  await page.goto("/games/truth-or-dare");
  await page
    .getByRole("button", { name: "PG-13 — Spicy", exact: true })
    .click();
  const result = page.waitForResponse(
    (r) => new URL(r.url()).pathname === "/api/decks/truth-or-dare",
  );
  await button(page, "Start game").click();
  const response = await result;
  expect(response.status()).toBe(200);
  expect(new URL(response.url()).searchParams.get("rating")).toBe("PG-13");
  const { cards } = (await response.json()) as {
    cards: { id: string; text: string; group: string; rating: string; gameId: string }[];
  };
  const published = publicPacks.social["truth-or-dare"]["PG-13"];
  expect(cards).toHaveLength(published.length);
  expect(cards.every(card => card.gameId === "truth-or-dare" && card.rating === "PG-13")).toBe(true);
  for (const group of ["Truth", "Dare"]) {
    const expectedGroup = published.filter(card => card.group === group);
    const deliveredGroup = cards.filter(card => card.group === group);
    expect(deliveredGroup).toHaveLength(expectedGroup.length);
    expect(new Map(deliveredGroup.map(card => [card.id, card.text]))).toEqual(
      new Map(expectedGroup.map(card => [card.id, card.text])),
    );
    const expected = new Set(expectedGroup.map(card => card.text));
    expect(expected.size).toBeGreaterThanOrEqual(20);
    await button(page, group).click();
    const first = await page.locator(".social-play h2.prompt").innerText();
    expect(expected.has(first)).toBe(true);
    await button(page, "Skip").click();
    await button(page, group).click();
    const next = await page.locator(".social-play h2.prompt").innerText();
    expect(expected.has(next)).toBe(true);
    expect(next).not.toBe(first);
    await button(page, "Finish turn").click();
  }
});
