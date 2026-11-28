import { test, expect, type Page } from "@playwright/test";
import type { ActingCard } from "../src/packs/acting/content";

async function launch(
  page: Page,
  slug: string,
  rating: "G" | "PG" | "PG-13" = "G",
): Promise<ActingCard[]> {
  await page.goto("/games/" + slug);
  if (rating !== "G")
    await page.locator('[data-rating="' + rating + '"]').click();
  const response = page.waitForResponse(
    (r) =>
      new URL(r.url()).pathname === "/api/decks/" + slug &&
      new URL(r.url()).searchParams.get("rating") === rating,
  );
  await page.getByRole("button", { name: /^start game$/i }).click();
  const payload = await (await response).json();
  expect(payload.gameId).toBe(slug);
  expect(payload.rating).toBe(rating);
  expect(Array.isArray(payload.cards)).toBe(true);
  return payload.cards;
}
async function hideByBlur(page: Page) {
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
}

test("private clue rounds score, discard violations, conceal, correct scores and rotate teams", async ({
  page,
}) => {
  const cards = await launch(page, "forbidden-clues", "PG");
  await page.getByLabel("Keep team scores").check();
  await page.getByRole("button", { name: "Reveal", exact: true }).click();
  const first = (await page.locator(".prompt").last().textContent())!.trim();
  const firstCard = cards.find((c) => c.text === first);
  expect(firstCard?.forbidden).toHaveLength(3);
  await expect(
    page.getByText("Forbidden words", { exact: true }).locator(".."),
  ).toContainText(firstCard!.forbidden!.join(" · "));
  await expect(
    page.getByText("Forbidden words", { exact: true }),
  ).toBeVisible();
  await hideByBlur(page);
  await expect(page.getByText(first, { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Reveal", exact: true }).click();
  await expect(page.getByText(first, { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Violation", exact: true }).click();
  await expect(page.getByText(first, { exact: true })).toHaveCount(0);
  await expect(page.getByRole("status")).toContainText("0 correct");
  await page.getByRole("button", { name: "Correct", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("1 correct");
  await page.getByRole("button", { name: "Undo score" }).click();
  await expect(page.getByRole("status")).toContainText("0 correct");
  await page.getByRole("button", { name: "Hide and pass" }).click();
  await page.getByRole("button", { name: "End turn" }).click();
  await page.getByRole("button", { name: "Add point" }).click();
  await page.getByRole("button", { name: "Next turn" }).click();
  await expect(page.getByText(/Team scores · Team 2/)).toBeVisible();
  await expect(
    page.getByText("Team 1: 1 · Team 2: 0", { exact: true }),
  ).toBeVisible();
});

for (const slug of ["telephone", "telephone-charades"]) {
  test(
    slug + " keeps its original concealed for the full chain",
    async ({ page }) => {
      await launch(page, slug);
      await page.getByRole("button", { name: "Start playing" }).click();
      await page.getByRole("button", { name: "Reveal", exact: true }).click();
      const original = await page.locator(".prompt").last().innerText();
      await page.getByRole("button", { name: "Hide and pass" }).click();
      await expect(page.getByText(original, { exact: true })).toHaveCount(0);
      await expect(
        page.getByText("Player 1 to Player 2", { exact: true }),
      ).toBeVisible();
      await page.getByRole("button", { name: "Handoff complete" }).click();
      await expect(
        page.getByText("Player 2 to Player 3", { exact: true }),
      ).toBeVisible();
      await page.getByRole("button", { name: "Handoff complete" }).click();
      await expect(page.getByText(original, { exact: true })).toHaveCount(0);
      await page.getByRole("button", { name: "Reveal original" }).click();
      await expect(page.getByText(original, { exact: true })).toBeVisible();
      await page.getByRole("button", { name: "Next round" }).click();
      await expect(page.getByText("Pass to Player 2")).toBeVisible();
    },
  );
}

test("drawing design is hidden until comparison and role swap draws fresh material", async ({
  page,
}) => {
  const cards = await launch(page, "back-to-back-drawing");
  await page.getByRole("button", { name: "Reveal", exact: true }).click();
  const design = page.locator('svg[role="img"]');
  const description = await design.getAttribute("aria-label");
  expect(cards.some((c) => c.text === description)).toBe(true);
  await page.getByRole("button", { name: "Drawing finished" }).click();
  await expect(design).toHaveCount(0);
  await page.getByRole("button", { name: "Compare drawings" }).click();
  await expect(design).toHaveAttribute("aria-label", description!);
  await page.getByRole("button", { name: /Swap roles/ }).click();
  await expect(design).toHaveCount(0);
  await page.getByRole("button", { name: "Reveal", exact: true }).click();
  await expect(design).not.toHaveAttribute("aria-label", description!);
});

test("interpreter performance rotates two roles and awards a manually corrected point", async ({
  page,
}) => {
  await launch(page, "gibberish-interpreter");
  await page.getByRole("button", { name: "Start playing" }).click();
  await expect(
    page.getByText("Speaker · Player 1 / Interpreter · Player 2"),
  ).toBeVisible();
  await page.getByRole("button", { name: "Start performance" }).click();
  await page.getByRole("button", { name: "End performance" }).click();
  await page.getByText("Scoreboard", { exact: true }).click();
  await page
    .getByRole("button", { name: "Add point to Player 1", exact: true })
    .click();
  await expect(page.locator(".score-row").first().locator("b")).toHaveText("1");
  await page.getByRole("button", { name: "Undo score" }).click();
  await expect(page.locator(".score-row").first().locator("b")).toHaveText("0");
  await page.getByRole("button", { name: "Rotate roles" }).click();
  await expect(
    page.getByText("Speaker · Player 2 / Interpreter · Player 3"),
  ).toBeVisible();
});

test("emotion and foreground word cards are visible only to the intended actor or helper", async ({
  page,
}) => {
  for (const slug of ["emotion-switch", "forehead-guess"]) {
    const cards = await launch(page, slug, "PG-13");
    await page.getByRole("button", { name: "Reveal", exact: true }).click();
    const prompt = (await page.locator(".prompt").last().textContent())!.trim();
    const card = cards.find((c) => c.text === prompt);
    expect(card).toBeDefined();
    if (slug === "emotion-switch") {
      await expect(
        page.getByText("Secret emotion", { exact: true }),
      ).toBeVisible();
      await expect(
        page.getByText("Secret emotion", { exact: true }).locator(".."),
      ).toHaveText("Secret emotion · " + card!.emotion);
    } else {
      expect(
        await page
          .locator(".prompt")
          .last()
          .evaluate((el) => parseFloat(getComputedStyle(el).fontSize)),
      ).toBeGreaterThanOrEqual(48);
    }
    await page.getByRole("button", { name: "Hide and pass" }).click();
    await expect(page.getByText(prompt, { exact: true })).toHaveCount(0);
  }
});

test("Charades exhausts its full selected deck of unique prompts and requires an explicit reshuffle", async ({
  page,
}) => {
  test.slow();
  const cards = await launch(page, "charades");
  await page.getByRole("button", { name: "Reveal", exact: true }).click();
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  const seen = new Set<string>();
  const size = cards.length;
  const deckInfo = "Card 1 of " + size + " · Charades";
  await expect(page.getByText(deckInfo, { exact: true })).toBeVisible();
  const byText = new Map(cards.map((card) => [card.text, card.id]));
  expect(size).toBeGreaterThanOrEqual(40);
  for (let i = 0; i < size; i++) {
    const prompt = (await page.locator(".prompt").last().textContent())!.trim();
    const id = byText.get(prompt);
    expect(id).toBeDefined();
    expect(seen.has(id!)).toBe(false);
    seen.add(id!);
    await page.getByRole("button", { name: "Pass", exact: true }).click();
  }
  await expect(
    page.getByRole("heading", { name: "Every card played" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Pass", exact: true }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Reshuffle deck" }).click();
  await page.getByRole("button", { name: "Reveal", exact: true }).click();
  await expect(page.getByText(deckInfo)).toBeVisible();
});

test("a timed acting turn expires while its card is concealed", async ({
  page,
}) => {
  await launch(page, "draw-and-guess");
  await page.clock.install();
  await page.getByLabel("Turn length").selectOption("30");
  await page.getByRole("button", { name: "Reveal", exact: true }).click();
  const prompt = await page.locator(".prompt").last().innerText();
  await page.getByRole("button", { name: "Hide and pass" }).click();
  await page.clock.fastForward(30_100);
  await expect(page.getByRole("button", { name: "Next turn" })).toBeVisible();
  await expect(page.getByText(prompt, { exact: true })).toHaveCount(0);
});
