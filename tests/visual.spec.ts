import { expect, test } from "@playwright/test";
import { THEMES } from "./routes";

/*
 * Visual snapshots: a picture of key pages is compared with an approved
 * baseline, so an unintended change anywhere on them fails the check.
 * After an intended change, update the baselines (see docs/CHECKS.md).
 */

const PAGES = [
  { name: "home", path: "/" },
  { name: "proof-runway", path: "/proofs/runway" },
  { name: "system", path: "/system" },
  { name: "how-its-made", path: "/how-its-made" },
];

for (const theme of THEMES) {
  test.describe(`${theme} mode`, { tag: "@visual" }, () => {
    test.use({
      colorScheme: theme,
      contextOptions: { reducedMotion: "reduce" },
    });

    for (const p of PAGES) {
      test(`${p.name} looks as approved`, async ({ page }) => {
        await page.goto(p.path);
        await page.evaluate(() => document.fonts.ready);
        // Load and decode every picture, lazy ones too, before the shot.
        await page.evaluate(async () => {
          const images = [...document.images];
          for (const img of images) img.loading = "eager";
          await Promise.all(images.map((img) => img.decode().catch(() => {})));
          await new Promise((done) =>
            requestAnimationFrame(() => requestAnimationFrame(done)),
          );
        });
        await expect(page.locator("[data-waiting]")).toHaveCount(0);
        if (p.name === "system") {
          await expect(page.locator("#colour table")).not.toContainText("…");
        }
        await expect(page).toHaveScreenshot(`${p.name}-${theme}.png`, {
          fullPage: true,
          // A long page under load can need a few captures to settle.
          timeout: 15_000,
        });
      });
    }
  });
}
