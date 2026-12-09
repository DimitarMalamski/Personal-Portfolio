import { expect, test } from "@playwright/test";
import { ROUTES, THEMES } from "./routes";

/*
 * The rules from the design system's review checklist that a browser can
 * check: pages load cleanly, nothing scrolls sideways, content never waits
 * for animation or JavaScript, and /system shows no contrast below AA.
 */

for (const route of ROUTES) {
  test(`${route.name} loads without errors or sideways scroll`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });

    const response = await page.goto(route.path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeVisible();

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow, "page is wider than the screen").toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test.describe("content never waits", () => {
  test("everything shows without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.locator("#definition")).toBeVisible();
    await expect(page.locator("#projects")).toBeVisible();
    await context.close();
  });

  test("the hero text shows at once with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("h1").first()).toBeVisible({ timeout: 1000 });
    await expect(page.locator("html")).not.toHaveAttribute("data-motion", "on");
    // The name's letters are in place, not rising.
    const moving = await page
      .locator(".big-name-letter")
      .evaluateAll(
        (els) =>
          els.filter((e) => getComputedStyle(e).animationName !== "none")
            .length,
      );
    expect(moving).toBe(0);
  });
});

for (const theme of THEMES) {
  test(`/system shows no colour below AA in ${theme} mode`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.goto("/system");
    const table = page.locator("#colour table");
    // Wait until the live values have been read from the stylesheet.
    await expect(table).not.toContainText("…");
    await expect(table).not.toContainText("below AA");
  });
}

test("the drawing tool is not on the live site", async ({ page }) => {
  const response = await page.goto("/draw");
  expect(response?.status()).toBe(404);
});
