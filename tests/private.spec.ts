import { expect, test, type Page } from "@playwright/test";

const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
async function press(page: Page, name: string) {
  await button(page, name).click();
}
async function start(page: Page, slug: string) {
  await page.goto("/games/" + slug);
  await page.getByRole("button", { name: /^start game$/i }).click();
  await press(page, "Start playing");
}
const handoff = (page: Page) => page.locator(".private-game .play-panel");
async function hideAndCheck(page: Page, secret: string) {
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await expect(handoff(page).getByText(secret, { exact: true })).toHaveCount(0);
  await expect(button(page, "Reveal")).toBeVisible();
}

test("two truths never shows the lie selection to voters and conceals private drafts", async ({
  page,
}) => {
  await start(page, "two-truths-and-a-lie");
  await press(page, "Reveal");
  const statements = ["I can whistle", "I own a moon base", "I dance"];
  for (const [i, text] of statements.entries())
    await handoff(page).getByRole("textbox").nth(i).fill(text);
  await handoff(page).getByRole("radio").nth(1).check();
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  await expect(handoff(page).getByRole("textbox")).toHaveCount(0);
  await press(page, "Reveal");
  await press(page, "Hide and pass");
  await press(page, "Reveal");
  await expect(handoff(page).getByRole("listitem")).toHaveText(statements);
  await expect(handoff(page).getByRole("radio")).toHaveCount(0);
  await press(page, "Finish voting");
  await press(page, "Reveal");
  await expect(handoff(page).getByRole("heading")).toHaveText(statements[1]);
  await press(page, "Next storyteller");
  await expect(handoff(page)).toContainText("Pass to Player 2");
});

test("story assignment stays hidden through vote, and skipping changes the topic", async ({
  page,
}) => {
  await start(page, "true-story-or-fake");
  await press(page, "Reveal");
  const first = await handoff(page).getByRole("heading").innerText();
  await press(page, "Skip topic");
  await press(page, "Reveal");
  await expect(handoff(page).getByRole("heading")).not.toHaveText(first);
  const invented = await handoff(page)
    .getByText("Invent a story", { exact: true })
    .count();
  await press(page, "Hide and pass");
  await expect(
    handoff(page).getByText(/tell a true story|invent a story/i),
  ).toHaveCount(0);
  await press(page, "Finish voting");
  await press(page, "Reveal");
  await expect(handoff(page).getByRole("heading")).toHaveText(
    invented ? "Invented story" : "True story",
  );
});

for (const slug of ["word-imposter", "odd-word-out"]) {
  test(
    slug +
      " deals exactly one outsider, conceals on background, and resolves a tied revote",
    async ({ page }) => {
      await start(page, slug);
      const assignments: string[] = [];
      for (let i = 0; i < 3; i++) {
        await expect(handoff(page)).toContainText("Pass to Player " + (i + 1));
        await press(page, "Reveal");
        const text = await handoff(page).getByRole("heading").innerText();
        assignments.push(text);
        if (i === 0) {
          await hideAndCheck(page, text);
          await press(page, "Reveal");
        }
        if (slug === "odd-word-out")
          await expect(handoff(page)).not.toContainText(/odd player|outsider/i);
        await press(page, "Hide and pass");
      }
      expect(new Set(assignments).size).toBe(2);
      if (slug === "word-imposter")
        expect(assignments.filter((v) => v.includes("imposter")).length).toBe(
          1,
        );
      await press(page, "Record accusation");
      await press(page, "Tied vote");
      await press(page, "Player 1");
      await press(page, "Player 2");
      await press(page, "Begin revote");
      await expect(button(page, "Player 3")).toHaveCount(0);
      await press(page, "Still tied");
      await press(page, "Reveal");
      await expect(handoff(page)).toContainText("The revote ended in a tie.");
      await expect(handoff(page).getByRole("heading")).toContainText(
        /imposter wins|odd player wins/i,
      );
    },
  );
}

test("rulekeeper can revisit the concealed rule before a final reveal", async ({
  page,
}) => {
  await start(page, "guess-the-secret-rule");
  await press(page, "Reveal");
  const rule = await handoff(page).getByRole("heading").innerText();
  await press(page, "Hide and pass");
  await expect(handoff(page)).not.toContainText(rule);
  await expect(handoff(page)).toContainText("Accepted");
  await press(page, "Keeper checks rule");
  await press(page, "Reveal");
  await expect(handoff(page).getByRole("heading")).toHaveText(rule);
  await press(page, "Hide and pass");
  await press(page, "End guessing");
  await press(page, "Reveal");
  await expect(handoff(page).getByRole("heading")).toHaveText(rule);
});

test("missions remain secret during tracking and manual score changes are reversible", async ({
  page,
}) => {
  await start(page, "secret-missions");
  const assignments: string[] = [];
  for (let i = 0; i < 2; i++) {
    await press(page, "Reveal");
    assignments.push(await handoff(page).getByRole("heading").innerText());
    await press(page, "Hide and pass");
  }
  expect(new Set(assignments).size).toBe(2);
  for (const task of assignments)
    await expect(handoff(page)).not.toContainText(task);
  await press(page, "Player 1");
  await expect(button(page, "Player 1 · Completed")).toBeVisible();
  await press(page, "Undo change");
  await press(page, "Player 2");
  await press(page, "End missions");
  await press(page, "Reveal");
  await expect(handoff(page)).toContainText("Player 1 · 0 points");
  await expect(handoff(page)).toContainText("Player 2 · 1 point");
  for (const task of assignments)
    await expect(handoff(page)).toContainText(task);
});

test("identical anonymous answers are presented separately without early author disclosure", async ({
  page,
}) => {
  await start(page, "who-wrote-it");
  for (let i = 0; i < 2; i++) {
    await press(page, "Reveal");
    await handoff(page).getByRole("textbox").fill("Same answer");
    await press(page, "Hide and pass");
    await expect(handoff(page).getByText("Same answer")).toHaveCount(0);
  }
  const authors: string[] = [];
  for (let i = 0; i < 2; i++) {
    await press(page, "Reveal");
    await expect(handoff(page)).not.toContainText(/Player 1|Player 2/);
    await expect(handoff(page)).toContainText("Same answer");
    await press(page, "Lock in guesses");
    await press(page, "Reveal");
    authors.push(
      await handoff(page)
        .getByText(/Written by/)
        .innerText(),
    );
    await press(page, i ? "Next round" : "Next answer");
  }
  expect(authors.sort()).toEqual([
    "Written by Player 1.",
    "Written by Player 2.",
  ]);
});

test("alibi asks the same questions separately and scores matches with undo", async ({
  page,
}) => {
  await start(page, "alibi");
  await press(page, "Reveal");
  await expect(page.getByRole("timer")).toBeVisible();
  await press(page, "Hide and pass");
  await press(page, "Reveal");
  const labels = await handoff(page).locator("label").allTextContents();
  for (let i = 0; i < 3; i++)
    await handoff(page)
      .getByRole("textbox")
      .nth(i)
      .fill("First witness detail " + i);
  await press(page, "Hide and pass");
  await press(page, "Reveal");
  expect(await handoff(page).locator("label").allTextContents()).toEqual(
    labels,
  );
  for (let i = 0; i < 3; i++) {
    const input = handoff(page).getByRole("textbox").nth(i);
    await expect(input).toHaveValue("");
    await input.fill("Second witness detail " + i);
  }
  await press(page, "Hide and pass");
  await press(page, "Reveal");
  await expect(handoff(page)).toContainText("First witness detail 2");
  await expect(handoff(page)).toContainText("Second witness detail 2");
  await button(page, "Mark match").first().click();
  await expect(handoff(page)).toContainText("1 of 3 matches");
  await press(page, "Undo match change");
  await expect(handoff(page)).toContainText("0 of 3 matches");
});

test("navigating back to a private game never restores a visible assignment", async ({
  page,
}) => {
  await start(page, "word-imposter");
  await press(page, "Reveal");
  const secret = await handoff(page).getByRole("heading").innerText();
  await page.goto("/games");
  await page.goBack();
  await expect(
    page.getByRole("heading", { name: secret, exact: true }),
  ).toHaveCount(0);
  expect(page.url()).toMatch(/\/games\/word-imposter\/?$/);
});
