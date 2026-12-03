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
    if (width < 900) {
      await page.getByRole("button", { name: "Open menu" }).click();
    }
    const navigation = page.getByRole("navigation", { name: "Main navigation" });
    await expect(navigation.getByRole("link")).toHaveCount(7);
    await expect(navigation.getByRole("link", { name: /^Home$/i })).toHaveAttribute("aria-current", "page");
    await expect(navigation.getByRole("link", { name: /^Game library$/i })).toHaveAttribute("href", "/games");
    if (width < 900) {
      await page.getByRole("button", { name: "Close menu" }).click();
    }
    const hero = page.getByRole("region", { name: /Less scrolling.*More laughing/i });
    await expect(hero.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(hero.getByText("80+ PARTY GAMES")).toBeVisible();
    await expect(hero.getByRole("list", { name: "Ways to play" }).getByRole("listitem")).toHaveCount(3);
    const surprise = hero.getByRole("button", { name: /^surprise us$/i });
    await expect(surprise).toBeVisible();
    await hero.getByRole("link", { name: /^find a game$/i }).click();
    await expect(
      page.getByRole("heading", { level: 1, name: /game library/i }),
    ).toBeVisible();
    await expect(page.getByRole("searchbox")).toBeVisible();
    await checkWidth();
    await page.getByRole("searchbox").fill("Name Five");
    await expect(page.locator(".card-link")).toHaveCount(1);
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
