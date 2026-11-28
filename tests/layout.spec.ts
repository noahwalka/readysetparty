import { test, expect } from "@playwright/test";
for (const width of [360, 390, 768, 1280]) {
  test(`Home, filters and play fit a ${width}px screen`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const origins = new Set<string>();
    page.on("request", (r) => origins.add(new URL(r.url()).origin));
    async function checkWidth() {
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeFocused();
    await checkWidth();
    await page.getByRole("link", { name: "Find a game" }).click();
    await expect(page.getByRole("searchbox")).toBeVisible();
    await checkWidth();
    await page.getByRole("searchbox").fill("Name Five");
    await page.locator(".card-link").click();
    await page.getByRole("button", { name: "Start game", exact: true }).click();
    await expect(
      page.getByRole("button", { name: "Start timer" }),
    ).toBeVisible();
    await checkWidth();
    for (const rect of await page
      .locator(".live-game button")
      .evaluateAll((elements) =>
        elements.map((e) => ({
          h: e.getBoundingClientRect().height,
          w: e.getBoundingClientRect().width,
        })),
      )) {
      expect(Math.min(rect.h, rect.w)).toBeGreaterThanOrEqual(44);
    }
    expect([...origins]).toEqual([new URL(page.url()).origin]);
  });
}
