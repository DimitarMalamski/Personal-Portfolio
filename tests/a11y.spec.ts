import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { ROUTES, THEMES } from "./routes";

/*
 * Accessibility: axe checks every page against WCAG 2.2 AA (contrast, labels,
 * headings, landmarks, keyboard names) in both themes.
 */

for (const theme of THEMES) {
  test.describe(`${theme} mode`, () => {
    test.use({
      colorScheme: theme,
      contextOptions: { reducedMotion: "reduce" },
    });

    for (const route of ROUTES) {
      test(`${route.name} passes axe`, async ({ page }) => {
        await page.goto(route.path);
        await page.evaluate(() => document.fonts.ready);
        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        const summary = violations.map(
          (v) =>
            `${v.id}: ${v.help} (${v.nodes.length}×, e.g. ${v.nodes[0]?.target.join(" ")})`,
        );
        expect(summary).toEqual([]);
      });
    }
  });
}
