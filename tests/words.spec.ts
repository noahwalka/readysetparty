import { expect, test, type Page } from "@playwright/test";
import { banks } from "../src/packs/words/content";

const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });

async function begin(page: Page, slug: string, players = false) {
  await page.goto("/games/" + slug);
  await page.getByRole("button", { name: /^start game$/i }).click();
  if (players) await button(page, "Start playing").click();
}

test("Name Five keeps an adjustable, pausable timer and a reversible human verdict", async ({
  page,
}) => {
  await begin(page, "name-five");
  await page.clock.install();
  await page.getByLabel("Time limit").selectOption("10");
  await button(page, "Start timer").click();
  await page.clock.fastForward(3000);
  await button(page, "Pause").click();
  const frozen = await page.getByRole("timer").innerText();
  await page.clock.fastForward(15000);
  await expect(page.getByRole("timer")).toHaveText(frozen);
  await button(page, "Reset timer").click();
  await expect(page.getByRole("timer")).toContainText("10s");
  await button(page, "Got five").click();
  await expect(page.getByText("Five named!", { exact: true })).toBeVisible();
  await button(page, "Undo result").click();
  await expect(button(page, "Got five")).toBeVisible();
});

test("Categories advances the turn, restores eliminated players and resets a round", async ({
  page,
}) => {
  await begin(page, "categories", true);
  await button(page, "Valid answer").click();
  await button(page, "Eliminate Player 2").click();
  await expect(page.getByText("Player 1 wins this round.")).toBeVisible();
  await button(page, "Undo elimination").click();
  await expect(button(page, "Eliminate Player 2")).toBeVisible();
  await button(page, "Eliminate Player 2").click();
  await button(page, "New round").click();
  await expect(button(page, "Eliminate Player 1")).toBeVisible();
});

test("Letter Categories displays a real pair, exhausts 20 pairs, then offers reshuffle", async ({
  page,
}) => {
  await begin(page, "letter-categories");
  const categories = new Set<string>();
  for (let i = 0; i < 20; i++) {
    const category = await page.locator(".prompt").innerText();
    categories.add(category);
    const pair = banks["letter-categories"].find(
      (card) => card.extra === category,
    );
    expect(pair).toBeDefined();
    await expect(
      page.getByText("Letter " + pair!.text, { exact: true }),
    ).toBeVisible();
    await button(page, "Next combination").click();
  }
  expect(categories.size).toBe(20);
  await button(page, "Reshuffle deck").click();
  await expect(button(page, "Next combination")).toBeVisible();
});

test("Alphabet Race handles skipped letters, undo and final tally", async ({
  page,
}) => {
  await begin(page, "alphabet-race");
  await expect(page.locator(".prompt")).toHaveText("A");
  await button(page, "Skip letter").click();
  await button(page, "Undo last letter").click();
  await expect(page.locator(".prompt")).toHaveText("A");
  await button(page, "Accept answer").click();
  for (let i = 1; i < 26; i++) await button(page, "Skip letter").click();
  await expect(page.getByText("1 of 26 letters filled.")).toBeVisible();
});

test("Last-Letter Chain validates words and allows a corrected handoff", async ({
  page,
}) => {
  await begin(page, "last-letter-chain");
  await page.getByLabel("Restrict the chain to a category").check();
  await expect(page.getByText(/Every answer must fit/)).toBeVisible();
  const seed = await page.locator(".prompt").innerText();
  const letter = seed.slice(-1).toLowerCase();
  const word = letter + "ar";
  await page.getByRole("textbox").fill((letter === "z" ? "y" : "z") + "oo");
  await button(page, "Accept word").click();
  await expect(page.locator(".play-panel").getByRole("alert")).toContainText(
    "Start with",
  );
  await page.getByRole("textbox").fill(word);
  await button(page, "Accept word").click();
  await expect(page.locator(".prompt")).toHaveText(word);
  await button(page, "Undo word").click();
  await expect(page.locator(".prompt")).toHaveText(seed);
});

for (const slug of ["rhyme-round", "word-association"]) {
  test(
    slug + " supports challenges with human adjudication",
    async ({ page }) => {
      await begin(page, slug);
      if (slug === "rhyme-round")
        await page.getByLabel("Use a 10-second turn timer").check();
      await button(page, "Challenge").click();
      await expect(page.getByText(/Hear the speaker out/)).toBeVisible();
      await button(page, "Accept challenged answer").click();
      await expect(page.getByText(/1 accepted link\./)).toBeVisible();
      if (slug === "rhyme-round")
        await expect(page.getByRole("timer")).toBeVisible();
    },
  );
}

test("Opposite Attack conceals its matching answer until requested", async ({
  page,
}) => {
  await begin(page, "opposite-attack");
  const word = await page.locator(".prompt").innerText();
  const answers = banks["opposite-attack"].find((c) => c.text === word)!.extra!;
  await expect(page.getByText(answers, { exact: true })).toHaveCount(0);
  await button(page, "Reveal opposites").click();
  await expect(page.getByText(answers, { exact: true })).toBeVisible();
  await button(page, "Next word").click();
  await expect(page.getByText(answers, { exact: true })).toHaveCount(0);
});

test("interview changes questions without restarting the turn and handles slips", async ({
  page,
}) => {
  await begin(page, "dont-say-yes-or-no");
  await page.clock.install();
  await button(page, "Start timer").click();
  await page.clock.fastForward(20000);
  await button(page, "Next question / skip").click();
  await page.clock.fastForward(11000);
  await expect(page.getByText(/Time is up\. Clean turn/)).toBeVisible();
  await button(page, "Switch guest").click();
  await button(page, "Mark a slip").click();
  await expect(page.getByText("Slip marked.")).toBeVisible();
  await button(page, "Correct result").click();
  await expect(page.getByText("Clean turn.")).toBeVisible();
});

test("Forbidden Letter provides the forbidden character and accepts a manual slip", async ({
  page,
}) => {
  await begin(page, "forbidden-letter");
  const topic = await page.locator(".prompt").innerText();
  const response = await page.request.get("/api/decks/forbidden-letter?rating=G");
  expect(response.ok()).toBe(true);
  const { cards } = await response.json() as { cards: { text: string; extra: string; rating: string }[] };
  const card = cards.find(c => c.text === topic && c.rating === "G");
  expect(card).toBeDefined();
  await expect(
    page.getByText("Forbidden letter · " + card!.extra, { exact: true }),
  ).toBeVisible();
  await button(page, "Mark a slip").click();
  await expect(page.getByText("Slip marked.")).toBeVisible();
});

test("No Um Allowed completes a 30-second turn and records a clean result", async ({
  page,
}) => {
  await begin(page, "no-um-allowed");
  await page.clock.install();
  await button(page, "Start timer").click();
  await page.clock.fastForward(30100);
  await expect(page.getByText("Time’s up!")).toBeVisible();
  await button(page, "Clean turn").click();
  await expect(page.getByText("Clean turn!", { exact: true })).toBeVisible();
});

test("Word Bomb hides the deadline and keeps the same fuse when the phone passes", async ({
  page,
}) => {
  await begin(page, "word-bomb", true);
  await page.clock.install();
  // The sampled fuse is exactly 18 seconds, so passing at second 12
  // must still expire six seconds later.
  await page.evaluate(() => {
    Math.random = () => 0;
  });
  await button(page, "Start hidden timer").click();
  await expect(page.getByRole("timer")).toHaveCount(0);
  await page.clock.fastForward(12000);
  await button(page, "Pass to Player 2").click();
  await page.clock.fastForward(6200);
  await expect(page.getByText("Player 2 was holding the phone.")).toBeVisible();
  await button(page, "New round").click();
  await expect(button(page, "Start hidden timer")).toBeVisible();
});

test("Count to 20 supports a restart, an undo, and a cooperative finish", async ({
  page,
}) => {
  await begin(page, "count-to-20");
  await button(page, "Count 1").click();
  await button(page, "Restart count").click();
  await expect(page.locator(".prompt")).toHaveText("Say 1");
  await button(page, "Undo").click();
  for (let i = 2; i <= 20; i++) await button(page, "Count " + i).click();
  await expect(page.locator(".prompt")).toHaveText("All 20 together!");
  await button(page, "Play again").click();
  await expect(page.locator(".prompt")).toHaveText("Say 1");
});

test("Memory Chain rotates speakers and can restart a failed spoken chain", async ({
  page,
}) => {
  await begin(page, "memory-chain", true);
  await button(page, "Successful turn").click();
  await expect(
    page.getByText(/Player 2: repeat the 1 previous item/),
  ).toBeVisible();
  await button(page, "Mistake").click();
  await expect(page.getByText("Chain ended at 1.")).toBeVisible();
  await button(page, "Restart chain").click();
  await expect(page.getByText("Player 1: name the first item.")).toBeVisible();
});
