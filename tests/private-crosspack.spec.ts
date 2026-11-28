import { expect, test } from "@playwright/test";

// These flows exercise each distinct private presenter through the application's own links.
for (const [slug, reveal, setup] of [
  ["charades", "Reveal", false],
  ["predict-my-ranking", "Reveal options", true],
  ["20-questions", "Reveal target", false],
  ["word-imposter", "Reveal", true],
] as const) {
  test(
    slug +
      " reveals by keyboard and removes private content on background, restore and Back",
    async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto("/games/" + slug);
      await page.getByRole("button", { name: /^start game$/i }).click();
      if (setup)
        await page
          .getByRole("button", { name: "Start playing", exact: true })
          .click();
      const show = page.getByRole("button", { name: reveal, exact: true });
      await show.focus();
      await page.keyboard.press("Enter");
      const live = page.getByRole("region", { name: "Game in progress" });
      const secret = await live.locator(".prompt").first().innerText();
      const snapshot = async () => await page.locator("body").ariaSnapshot();
      expect(await snapshot()).toContain(secret);

      await page.evaluate(() => {
        Object.defineProperty(document, "hidden", {
          value: true,
          configurable: true,
        });
        document.dispatchEvent(new Event("visibilitychange"));
        Reflect.deleteProperty(document, "hidden");
      });
      await expect(show).toBeVisible();
      expect(await snapshot()).not.toContain(secret);
      expect((await page.locator("body").textContent())?.includes(secret)).toBe(
        false,
      );
      await show.click();
      await page.evaluate(() =>
        window.dispatchEvent(
          new PageTransitionEvent("pageshow", { persisted: true }),
        ),
      );
      await expect(show).toBeVisible();
      expect(await snapshot()).not.toContain(secret);
      await show.click();
      await page
        .getByRole("link", { name: "Back to game library", exact: true })
        .click();
      await expect(page).toHaveURL(/\/games$/);
      await page.goBack();
      await expect(page).toHaveURL(new RegExp("/games/" + slug + "$"));
      await expect(page.locator("h1")).toBeVisible();
      expect(await snapshot()).not.toContain(secret);
      expect(
        await page.evaluate(
          () => JSON.stringify(localStorage) + JSON.stringify(sessionStorage),
        ),
      ).not.toContain(secret);
      expect(errors).toEqual([]);
    },
  );
}
