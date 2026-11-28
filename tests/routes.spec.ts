import { expect, test } from "@playwright/test";
import { games } from "../src/lib/registry";

for (const game of games) {
  test("direct route, start and replay · " + game.name, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    const response = await page.goto("/games/" + game.slug);
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { name: game.name, exact: true, level: 1 }),
    ).toBeVisible();
    await expect(page).toHaveTitle(
      new RegExp(game.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
    );
    const picker = page.getByRole("group", { name: "Choose a content rating" });
    if (game.availableRatings.length) {
      await expect(picker.getByRole("button")).toHaveCount(game.availableRatings.length);
      await expect(picker.locator('button[data-rating="G"]')).toHaveAttribute("aria-pressed", "true");
    } else {
      await expect(picker).toHaveCount(0);
    }
    await page.getByRole("button", { name: /^start game$/i }).click();
    const panel = page.locator(".play-panel").first();
    await expect(panel).toBeVisible();
    const setup = page.getByRole("button", {
      name: "Start playing",
      exact: true,
    });
    if (await setup.isVisible()) {
      await setup.click();
      await expect(setup).toHaveCount(0);
      await expect(panel).toBeVisible();
    }
    await expect(panel).not.toHaveText(/^\s*$/);
    await page.getByRole("button", { name: /^finish game$/i }).click();
    const replay = page.getByRole("button", { name: /^play again$/i });
    await expect(replay).toBeVisible();
    await replay.click();
    await expect(panel).toBeVisible();
    expect(errors).toEqual([]);
  });
}
