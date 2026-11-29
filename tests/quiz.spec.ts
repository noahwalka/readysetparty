import { expect, test, type Page } from "@playwright/test";
import { banks } from "../src/packs/quiz/content";
import { verdict } from "../src/packs/quiz/logic";
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
async function begin(page: Page, slug: string) {
  await page.goto("/games/" + slug);
  await page.getByRole("button", { name: /^Start game$/i }).click();
}

for (const slug of ["party-trivia", "emoji-puzzles", "riddle-race"]) {
  test(
    slug + " hides its answer until reveal and advances without repeating",
    async ({ page }) => {
      await begin(page, slug);
      const title = page.locator("h2.prompt").first();
      const text = await title.innerText();
      const card = banks[slug].find((c) => c.text === text)!;
      await expect(page.getByRole("region", { name: "Answer" })).toHaveCount(0);
      if (slug === "riddle-race") {
        await button(page, "Start 30-second race").click();
        await expect(page.getByRole("timer")).toBeVisible();
      }
      await button(page, "Reveal answer").click();
      await expect(page.getByRole("region", { name: "Answer" })).toContainText(
        String(card.answer),
      );
      if (slug !== "emoji-puzzles") {
        await page.getByText("Scoreboard", { exact: true }).click();
        await button(page, "Add point to Team 1").click();
        await expect(
          page.locator(".score-row").first().locator("b"),
        ).toHaveText("1");
        await button(page, "Undo score").click();
        await expect(
          page.locator(".score-row").first().locator("b"),
        ).toHaveText("0");
      }
      await button(page, "Next round").click();
      await expect(title).not.toHaveText(text);
      await expect(page.getByRole("region", { name: "Answer" })).toHaveCount(0);
    },
  );
}
for (const slug of ["true-or-false", "higher-or-lower"]) {
  test(slug + " judges a chosen verdict and explains", async ({ page }) => {
    await begin(page, slug);
    const text = await page.locator("h2.prompt").first().innerText();
    const c = banks[slug].find((c) => c.text === text)!;
    const answer =
      slug === "true-or-false"
        ? String(c.answer)
        : verdict(Number(c.a), Number(c.b));
    await button(page, answer).click();
    await expect(page.getByRole("region", { name: "Answer" })).toContainText(
      "Correct!",
    );
    await expect(page.getByRole("region", { name: "Answer" })).toContainText(
      String(c.explanation),
    );
  });
}
test("numeric guesses reject invalid input, award ties, and can be corrected before advancing", async ({
  page,
}) => {
  await begin(page, "closest-guess-wins");
  await button(page, "Start playing").click();
  await button(page, "Check guesses").click();
  await expect(
    page.getByRole("region", { name: "Game in progress" }).getByRole("alert"),
  ).toContainText("Enter one number for everyone");
  const text = await page.locator("h2.prompt").first().innerText();
  const answer = Number(
    banks["closest-guess-wins"].find((c) => c.text === text)!.value,
  );
  await page.getByLabel("Player 1 guess").fill((answer - 1).toFixed(3));
  await page.getByLabel("Player 2 guess").fill((answer + 1).toFixed(3));
  await button(page, "Check guesses").click();
  await expect(page.getByText(/\+1 point$/)).toHaveCount(2);
  await button(page, "Edit guesses").click();
  await page.getByLabel("Player 1 guess").fill(String(answer));
  await button(page, "Check guesses").click();
  await expect(page.getByText(/\+1 point$/)).toHaveCount(1);
  await button(page, "Next round").click();
  await expect(page.getByText("Player 1: 1", { exact: true })).toBeVisible();
  await expect(page.getByText("Player 2: 0", { exact: true })).toBeVisible();
});
test("Memory Flash removes stimuli at the deadline, scores distinct recall and deals fresh words", async ({
  page,
}) => {
  await page.clock.install();
  await begin(page, "memory-flash");
  await button(page, "Show words").click();
  const first = await page
    .getByRole("list", { name: "Study words" })
    .getByRole("listitem")
    .allTextContents();
  expect(new Set(first).size).toBe(6);
  await page.clock.fastForward(8100);
  for (const word of first)
    await expect(page.getByText(word, { exact: true })).toHaveCount(0);
  await page
    .getByRole("textbox")
    .fill(first[0].toUpperCase() + ", " + first[0] + ", " + first[1]);
  await button(page, "Check answer").click();
  await expect(page.getByText("2 of 6 recalled")).toBeVisible();
  await button(page, "Next round").click();
  await button(page, "Show words").click();
  for (const word of first)
    await expect(page.getByText(word, { exact: true })).toHaveCount(0);
});
test("What's Missing masks the whole set before showing five and judges the missing word", async ({
  page,
}) => {
  await page.clock.install();
  await begin(page, "whats-missing");
  await button(page, "Show words").click();
  const first = await page
    .getByRole("list", { name: "Study words" })
    .getByRole("listitem")
    .allTextContents();
  await button(page, "Hide words now").click();
  await expect(page.getByText("Hold that thought…")).toBeVisible();
  for (const word of first)
    await expect(page.getByText(word, { exact: true })).toHaveCount(0);
  await page.clock.fastForward(1600);
  const remaining = await page
    .getByRole("list", { name: "Remaining words" })
    .getByRole("listitem")
    .allTextContents();
  const difference = first.filter((w) => !remaining.includes(w));
  expect(difference).toHaveLength(1);
  expect(remaining).toHaveLength(5);
  await page.getByLabel("Your guess").fill(difference[0].toLowerCase());
  await button(page, "Check answer").click();
  await expect(
    page.getByText("Correct! You found the missing item."),
  ).toBeVisible();
});
test("20 Questions conceals its private target, limits the counter, and reveals after each outcome", async ({
  page,
}) => {
  await begin(page, "20-questions");
  await button(page, "Reveal target").click();
  const target = await page.locator("h2.prompt").first().innerText();
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await expect(page.getByText(target, { exact: true })).toHaveCount(0);
  await button(page, "Reveal target").click();
  await button(page, "Hide and pass").click();
  await expect(page.getByText(target, { exact: true })).toHaveCount(0);
  await button(page, "Count question").click();
  await button(page, "Undo question").click();
  for (let i = 0; i < 20; i++) await button(page, "Count question").click();
  await expect(button(page, "Count question")).toBeDisabled();
  await button(page, "Failed").click();
  await button(page, "Reveal final target").click();
  await expect(page.getByText(target, { exact: true })).toBeVisible();
  await button(page, "Next round").click();
  await expect(page.getByText(target, { exact: true })).toHaveCount(0);
  await button(page, "Reveal target").click();
  await button(page, "Hide and pass").click();
  await button(page, "Solved").click();
  await expect(page.getByRole("heading", { name: "Solved!" })).toBeVisible();
});
