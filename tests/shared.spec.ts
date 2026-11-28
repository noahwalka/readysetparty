import { expect, test } from "@playwright/test";

test("a paused, resumed, finished timer releases its interval on every exit", async ({
  page,
}) => {
  await page.goto("/games/name-five");
  await page.getByRole("button", { name: /^start game$/i }).click();
  await page.evaluate(() => {
    const live = new Set<number>();
    const set = window.setInterval.bind(window);
    const clear = window.clearInterval.bind(window);
    Object.defineProperty(window, "liveGameIntervals", { value: live });
    window.setInterval = ((
      callback: TimerHandler,
      delay?: number,
      ...args: unknown[]
    ) => {
      const id = set(callback, delay, ...args);
      if (delay === 100) live.add(id);
      return id;
    }) as typeof window.setInterval;
    window.clearInterval = ((id?: number) => {
      if (id !== undefined) live.delete(id);
      clear(id);
    }) as typeof window.clearInterval;
  });
  const count = () =>
    page.evaluate(
      () =>
        (window as unknown as { liveGameIntervals: Set<number> })
          .liveGameIntervals.size,
    );
  const start = page.getByRole("button", { name: "Start timer", exact: true });
  await start.click();
  await expect.poll(count).toBe(1);
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await expect.poll(count).toBe(0);
  await start.click();
  await expect.poll(count).toBe(1);
  await page.getByRole("button", { name: /^finish game$/i }).click();
  await expect.poll(count).toBe(0);
  await page.getByRole("button", { name: /^play again$/i }).click();
  await expect(start).toBeVisible();
  await expect.poll(count).toBe(0);
});

test("player setup validates names, renders markup as text, and score corrections can be undone", async ({
  page,
}) => {
  await page.goto("/games/gibberish-interpreter");
  await page.getByRole("button", { name: /^start game$/i }).click();
  await page.getByLabel("Player 1", { exact: true }).fill("Player 2");
  await page.getByRole("button", { name: "Start playing" }).click();
  await expect(page.locator(".play-panel").getByRole("alert")).toHaveText(
    "Give each player a different name.",
  );
  await page.getByLabel("Player 1", { exact: true }).fill("<b>Host</b>");
  await page.getByRole("button", { name: "Start playing" }).click();
  await expect(page.getByText(/Speaker · <b>Host<\/b>/)).toBeVisible();
  await page.getByRole("button", { name: "Start performance" }).click();
  await page.getByRole("button", { name: "End performance" }).click();
  await page.getByText("Scoreboard", { exact: true }).click();
  await page
    .getByRole("button", { name: "Add point to <b>Host</b>", exact: true })
    .click();
  await page
    .getByRole("button", {
      name: "Subtract point from <b>Host</b>",
      exact: true,
    })
    .click();
  await expect(page.locator(".score-row b").first()).toHaveText("0");
  await page.getByRole("button", { name: "Undo score" }).click();
  await expect(page.locator(".score-row b").first()).toHaveText("1");
});
