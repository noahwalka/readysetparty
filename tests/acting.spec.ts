import { test, expect, type Page } from "@playwright/test";
import { banks } from "../src/packs/acting/content";

async function launch(page: Page, slug: string) {
  await page.goto("/games/" + slug);
  await page.getByRole("button", { name: /^start game$/i }).click();
}
async function hideByBlur(page: Page) {
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
}

test("private clue rounds score, discard violations, conceal, correct scores and rotate teams", async ({
  page,
}) => {
  await launch(page, "forbidden-clues");
  await page.getByLabel("Keep team scores").check();
  await page.getByRole("button", { name: "Reveal", exact: true }).click();
  const first = (await page.locator(".prompt").last().innerText()).trim();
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
  await launch(page, "back-to-back-drawing");
  await page.getByRole("button", { name: "Reveal", exact: true }).click();
  const design = page.locator('svg[role="img"]');
  const description = await design.getAttribute("aria-label");
  expect(
    banks["back-to-back-drawing"].some((c) => c.text === description),
  ).toBe(true);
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
    await launch(page, slug);
    await page.getByRole("button", { name: "Reveal", exact: true }).click();
    const prompt = await page.locator(".prompt").last().innerText();
    if (slug === "emotion-switch") {
      const card = banks[slug].find((c) => c.text === prompt);
      await expect(
        page.getByText("Secret emotion", { exact: true }),
      ).toBeVisible();
      await expect(page.getByText(new RegExp(card!.emotion!))).toBeVisible();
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

test("Charades exhausts 40 unique prompts and requires an explicit reshuffle", async ({
  page,
}) => {
  await launch(page, "charades");
  await page.getByRole("button", { name: "Reveal", exact: true }).click();
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  const seen = new Set<string>();
  for (let i = 0; i < 40; i++) {
    const prompt = await page.locator(".prompt").last().innerText();
    expect(seen.has(prompt)).toBe(false);
    seen.add(prompt);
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
  await expect(page.getByText("Card 1 of 40 · Charades")).toBeVisible();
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
