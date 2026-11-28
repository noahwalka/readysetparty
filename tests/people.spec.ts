import { test, expect, type Page } from "@playwright/test";

async function launch(page: Page, slug: string, seats = 0) {
  await page.goto("/games/" + slug);
  await page.getByRole("button", { name: /^start game$/i }).click();
  if (seats) {
    while ((await page.getByRole("textbox").count()) < seats)
      await page.getByRole("button", { name: "Add player" }).click();
    await page.getByRole("button", { name: "Start playing" }).click();
  }
}
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });

test("host scores and corrects a majority round without counting it twice", async ({
  page,
}) => {
  await launch(page, "majority-wins", 3);
  await expect(button(page, "Score this vote")).toBeDisabled();
  const groups = page.getByRole("group");
  for (const [i, label] of ["B", "A", "B"].entries()) {
    await groups
      .filter({ has: page.locator("legend", { hasText: `Player ${i + 1}` }) })
      .getByRole("radio", { name: label, exact: true })
      .check();
  }
  await button(page, "Score this vote").click();
  await expect(page.getByText("Side B scores!")).toBeVisible();
  await expect(button(page, "Score this vote")).toHaveCount(0);
  await page.getByText("Scoreboard", { exact: true }).click();
  await expect(
    page.getByLabel("Player 1: 1 points", { exact: true }),
  ).toBeVisible();
  await button(page, "Next round").click();
  await expect(page.getByRole("radio", { checked: true })).toHaveCount(0);
  await button(page, "Undo score").click();
  await expect(
    page.getByLabel("Player 1: 0 points", { exact: true }),
  ).toBeVisible();
});

test("minority round awards nobody for a unanimous vote", async ({ page }) => {
  await launch(page, "minority-wins", 3);
  for (const voter of await page
    .getByRole("radio", { name: "A", exact: true })
    .all())
    await voter.check();
  await button(page, "Score this vote").click();
  await expect(page.getByText("Unanimous — zero points.")).toBeVisible();
});
test("split prediction locks before actual votes and awards the exact predictor", async ({
  page,
}) => {
  await launch(page, "guess-the-group-split", 3);
  const pred = page.getByLabel("Predicted yes votes");
  await pred.fill("4");
  await expect(button(page, "Lock prediction")).toBeDisabled();
  await pred.fill("0");
  await button(page, "Lock prediction").click();
  await expect(pred).toHaveCount(0);
  await page.getByLabel("Actual yes votes").fill("0");
  await button(page, "Check prediction").click();
  await expect(
    page.getByText("Exact match! One point for Player 1."),
  ).toBeVisible();
  await button(page, "Next round").click();
  await expect(page.getByText("Player 2 predicts")).toBeVisible();
});
test("private rankings stay hidden through handoff and backgrounding", async ({
  page,
}) => {
  await launch(page, "predict-my-ranking", 2);
  await expect(
    page.getByRole("heading", { name: "Pass to Player 1" }),
  ).toBeVisible();
  await button(page, "Reveal options").click();
  const panel = page.locator(".people-session .play-panel");
  const opts = panel.locator(".actions").first().getByRole("button");
  const original = await opts.allTextContents();
  for (const i of [2, 0]) await button(page, original[i]).click();
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await expect(
    page.getByRole("list", { name: "Your private ranking" }),
  ).toHaveCount(0);
  await button(page, "Reveal options").click();
  await button(page, original[1]).click();
  await button(page, "Hide and pass").click();
  await expect(
    page.getByRole("list", { name: "Your private ranking" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("list", { name: "Revealed ranking" }),
  ).toHaveCount(0);
  await button(page, "Reveal ranking").click();
  await expect(
    page.getByRole("list", { name: "Revealed ranking" }).getByRole("listitem"),
  ).toHaveText([original[2], original[0], original[1]]);
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  await expect(
    page.getByRole("list", { name: "Revealed ranking" }),
  ).toHaveCount(0);
});
test("spotlight rotates, group discoveries can be corrected, and crews have three roles", async ({
  page,
}) => {
  await launch(page, "who-knows-me-best", 2);
  await button(page, "All guesses are in").click();
  await expect(page.getByText(/Player 1, share your answer/)).toBeVisible();
  await button(page, "Next round").click();
  await expect(page.getByText("In the spotlight · Player 2")).toBeVisible();
  await launch(page, "find-common-ground");
  for (let i = 0; i < 3; i++) await button(page, "Everyone agrees").click();
  await expect(button(page, "Everyone agrees")).toBeDisabled();
  await button(page, "Undo answer").click();
  await expect(page.getByText("2 of 3 shared answers")).toBeVisible();
  await launch(page, "draft-your-crew");
  await expect(page.locator(".people-options li")).toHaveCount(3);
  const count = await page.request.get("/api/decks/draft-your-crew?rating=G");
  expect(count.ok()).toBe(true);
  const total = (await count.json()).cards.length;
  expect(total).toBeGreaterThanOrEqual(20);
  await button(page, "Next round").click();
  await expect(page.getByText("Round 2 of " + total)).toBeVisible();
  await launch(page, "group-awards");
  const before = await page.locator(".people-session .prompt").textContent();
  await button(page, "Next round").click();
  await expect(page.locator(".people-session .prompt")).not.toHaveText(before!);
});
test("countdowns signal pointing and synchronized answers, with one shared match point", async ({
  page,
}) => {
  await launch(page, "most-likely-to");
  await button(page, "Start timer").click();
  await expect(page.getByRole("heading", { name: "Point now!" })).toBeVisible({
    timeout: 10000,
  });
  await launch(page, "think-alike", 2);
  await button(page, "Start timer").click();
  await expect(button(page, "Mark a match")).toBeVisible({ timeout: 10000 });
  await button(page, "Mark a match").click();
  await expect(page.getByText("Match! One shared point.")).toBeVisible();
  await page.getByText("Scoreboard", { exact: true }).click();
  await expect(page.getByLabel("Group matches: 1 points")).toBeVisible();
});
