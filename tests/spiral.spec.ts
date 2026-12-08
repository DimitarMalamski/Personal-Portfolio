import { expect, test } from "@playwright/test";
import { decimalYear, fontysTerms, termState } from "../src/data/profile";

/*
 * §3's golden spiral (spec 0006): eight squares, the current semester
 * marked from the date, a slip on hover and focus, and "what is this
 * curve?" that opens and closes with the mouse, the keyboard and without
 * JavaScript, all without sideways scroll.
 */

const sideways = () =>
  document.documentElement.scrollWidth - document.documentElement.clientWidth;

test("the spiral has eight squares and marks the current semester", async ({ page }) => {
  await page.goto("/");
  const figure = page.locator("#open-problems .golden-spiral");
  const squares = figure.locator(".gs-square");
  await expect(squares).toHaveCount(8);

  const today = decimalYear(new Date());
  for (const [i, t] of fontysTerms.entries()) {
    await expect(squares.nth(i)).toHaveAttribute("data-state", termState(t, today));
  }
  const current = fontysTerms.find((t) => termState(t, today) === "now");
  if (current) {
    await expect(figure.locator('.gs-square[data-state="now"]')).toHaveAttribute(
      "aria-label",
      new RegExp(`^Semester ${current.number}\\b.*Now\\.$`),
    );
  }
  // Undated semesters get no invented name or date.
  await expect(squares.nth(7)).toHaveAttribute("aria-label", /^Semester 8\. Still to come\.$/);
});

test("a square shows its semester on hover and keyboard focus", async ({ page }) => {
  await page.goto("/");
  const figure = page.locator("#open-problems .golden-spiral");
  const slip = figure.locator(".gs-slip");
  const squares = figure.locator(".gs-square");

  await squares.nth(5).scrollIntoViewIfNeeded();
  await squares.nth(5).hover();
  await expect(slip).toBeVisible();
  await expect(slip).toContainText("Semester 6");

  await page.mouse.move(0, 0);
  await squares.nth(2).focus();
  await page.keyboard.press("Tab");
  await expect(slip).toContainText("Semester 4");
  expect(await page.evaluate(sideways)).toBeLessThanOrEqual(0);

  await page.keyboard.press("Escape");
  await expect(slip).toBeHidden();
});

test("what is this curve? opens and closes", async ({ page }) => {
  await page.goto("/");
  const figure = page.locator("#open-problems .golden-spiral");
  const toggle = figure.locator("summary");
  const note = figure.locator(".gs-curve-note");

  await expect(note).toBeHidden();
  await toggle.click();
  await expect(note).toBeVisible();
  await expect(note).toContainText("golden ratio");
  await expect(toggle).toHaveText("close ×", { useInnerText: true });
  expect(await page.evaluate(sideways)).toBeLessThanOrEqual(0);

  await toggle.press("Enter");
  await expect(note).toBeHidden();
  await expect(toggle).toHaveText("what is this curve? →", { useInnerText: true });
});

test("without JavaScript the spiral shows and the note still opens", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  const figure = page.locator("#open-problems .golden-spiral");
  await expect(figure.locator(".gs-spiral")).toBeVisible();
  await figure.locator("summary").click();
  await expect(figure.locator(".gs-curve-note")).toBeVisible();
  await context.close();
});
