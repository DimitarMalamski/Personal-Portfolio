import { expect, test } from "@playwright/test";
import { references } from "../src/data/profile";

/*
 * §4 References (spec 0007): four rows, each one link to the right place;
 * the Email row's copy; the paper plane that flies before the email opens
 * (and opens at once with reduced motion); no margin doodle or note; and
 * no sideways scroll, not even mid-flight.
 */

const sideways = () =>
  document.documentElement.scrollWidth - document.documentElement.clientWidth;

const email = references.find((r) => r.href.startsWith("mailto:"))!;

// Records whether the page handled a click itself, then stops the browser
// from following the link (a mailto: would leave the test).
const recordClicks = () => {
  window.addEventListener("click", (e) => {
    (window as unknown as { prevented: boolean }).prevented =
      e.defaultPrevented;
    e.preventDefault();
  });
};

test("each reference is one row and one link to the right place", async ({
  page,
}) => {
  await page.goto("/");
  const rows = page.locator("#references .ref-row");
  await expect(rows).toHaveCount(references.length);

  for (const [i, ref] of references.entries()) {
    const links = rows.nth(i).getByRole("link");
    await expect(links).toHaveCount(1);
    await expect(links).toHaveAttribute("href", ref.href);
    const where = ref.href.startsWith("mailto:") ? ref.text : ref.label;
    await expect(links).toHaveAccessibleName(`${ref.title}, ${where}`);
  }
  await expect(rows.nth(0)).toContainText(`GitHub · ${references[0].text}`);
  await expect(rows.nth(2)).toContainText(`the fastest way · ${email.text}`);

  // The margin plane and "the fastest way" note are gone.
  await expect(page.locator("#references .margin-note")).toHaveCount(0);
  await expect(page.locator("#references").getByText("say hi")).toHaveCount(0);
});

test("the Email row copies the address and says copied!", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const copy = page.getByRole("button", { name: "Copy the address" });
  await expect(copy).toHaveCount(1);
  await copy.scrollIntoViewIfNeeded();
  await copy.click();
  await expect(copy).toContainText("copied!");
  await expect(page.locator("#references .copy-hand [role=status]")).toHaveText(
    "copied!",
  );
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    email.text,
  );
  await expect(copy).toContainText("copy", { timeout: 4000 });
  await expect(copy).not.toContainText("copied!");
});

test("the paper plane flies off, then comes back", async ({ page }) => {
  await page.addInitScript(recordClicks);
  await page.goto("/");
  const plane = page.getByRole("link", { name: "Send me an email" });
  await expect(plane).toHaveAttribute("href", email.href);
  await plane.scrollIntoViewIfNeeded();
  await plane.click();

  const box = page.locator("#references .paper-plane");
  await expect(box).toHaveAttribute("data-flight", "flying");
  await expect(box).toContainText("off it goes · opening your email…");
  expect(
    await page.evaluate(
      () => (window as unknown as { prevented: boolean }).prevented,
    ),
  ).toBe(true);
  await page.waitForTimeout(1100);
  expect(await page.evaluate(sideways)).toBeLessThanOrEqual(0);
  await expect(box).toHaveAttribute("data-flight", "back", { timeout: 4000 });
});

test("with reduced motion the plane opens the email at once", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(recordClicks);
  await page.goto("/");
  const plane = page.getByRole("link", { name: "Send me an email" });
  await plane.scrollIntoViewIfNeeded();
  await plane.click();
  expect(
    await page.evaluate(
      () => (window as unknown as { prevented: boolean }).prevented,
    ),
  ).toBe(false);
  await expect(page.locator("#references .paper-plane")).toHaveAttribute(
    "data-flight",
    "idle",
  );
});

test("without JavaScript the rows and the plane are plain links", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("#references .ref-link")).toHaveCount(
    references.length,
  );
  await expect(
    page.getByRole("link", { name: "Send me an email" }),
  ).toBeVisible();
  await expect(page.locator("#references .copy-hand")).toBeHidden();
  expect(await page.evaluate(sideways)).toBeLessThanOrEqual(0);
  await context.close();
});
