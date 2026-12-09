import { expect, test } from "@playwright/test";
import { numberedProjects } from "../src/data/projects";

/*
 * Project pages (spec 0005): a cover with the only h1, then the proof as
 * numbered steps whose evidence opens and closes, the first step with
 * evidence open at load, and figures numbered in reading order.
 */

for (const p of numberedProjects) {
  test(`${p.slug}: cover, steps and figures`, async ({ page }) => {
    await page.goto(`/proofs/${p.slug}`);

    // The cover: the rose, then the label, the title (the only h1) and the theorem.
    const cover = page.locator(".project-cover");
    await expect(cover.locator(".cover-rose path")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(cover.locator("h1")).toHaveText(p.title);
    await expect(cover).toContainText(`${p.kind} ${p.number}`);
    await expect(cover).toContainText(p.theorem);
    await expect(
      cover.getByRole("link", { name: "scroll to read" }),
    ).toHaveAttribute("href", "#proof");

    // One step per proof line.
    const steps = page.locator("#proof .proof-step");
    await expect(steps).toHaveCount(p.proof.length);

    // The first step with evidence is open, the others are closed.
    const details = page.locator("#proof details.step-details");
    const count = await details.count();
    expect(count, "at least one step has evidence").toBeGreaterThan(0);
    const states = await details.evaluateAll((els) =>
      els.map((d) => (d as HTMLDetailsElement).open),
    );
    expect(states).toEqual(states.map((_, i) => i === 0));

    // Figures are numbered 1, 2, 3, … in reading order, closed steps included.
    const numbers = ((await page.locator("#proof").textContent()) ?? "")
      .match(/Figure (\d+)\./g)
      ?.map((s) => Number(s.match(/\d+/)![0]));
    expect(numbers?.length).toBeGreaterThan(0);
    expect(numbers).toEqual(numbers?.map((_, i) => i + 1));

    // Opening every step keeps the page from scrolling sideways.
    await details.evaluateAll((els) =>
      els.forEach((d) => ((d as HTMLDetailsElement).open = true)),
    );
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow, "page is wider than the screen").toBeLessThanOrEqual(0);
  });
}

test("a step opens and closes with the mouse and the keyboard", async ({
  page,
}) => {
  await page.goto("/proofs/careerpath");
  const step = page.locator("#proof details.step-details").nth(1);
  const summary = step.locator("summary");
  await expect(summary).toHaveAccessibleName(/^Step 2: Over 80% test coverage/);
  await expect(step).not.toHaveAttribute("open");
  await expect(step.locator(".step-evidence")).toBeHidden();

  await summary.click();
  await expect(step).toHaveAttribute("open");
  await expect(step.locator(".step-evidence figure")).toBeVisible();
  await expect(summary.locator(".step-toggle")).toHaveText(/hide/);

  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(step).not.toHaveAttribute("open");
  await expect(summary.locator(".step-toggle")).toHaveText(/show the evidence/);
});

test("open all steps, then close all steps", async ({ page }) => {
  await page.goto("/proofs/careerpath");
  const details = page.locator("#proof details.step-details");
  const openAll = page.getByRole("button", { name: "open all steps" });
  await openAll.click();
  for (const d of await details.all()) await expect(d).toHaveAttribute("open");
  const closeAll = page.getByRole("button", { name: "close all steps" });
  await closeAll.click();
  for (const d of await details.all())
    await expect(d).not.toHaveAttribute("open");
  await expect(openAll).toBeVisible();
});

test("a link to a figure in a closed step opens it", async ({ page }) => {
  await page.goto("/proofs/careerpath#figure-5");
  const step = page.locator("#proof details.step-details").nth(2);
  await expect(step).toHaveAttribute("open");
  await expect(page.locator("#figure-5")).toBeInViewport();
});

test("without JavaScript the cover shows and the steps still open", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/proofs/careerpath");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator(".cover-text")).toHaveCSS("opacity", "1");
  await expect(page.getByRole("button", { name: /all steps/ })).toHaveCount(0);
  const step = page.locator("#proof details.step-details").nth(1);
  await step.locator("summary").click();
  await expect(step).toHaveAttribute("open");
  await context.close();
});

test("with reduced motion the cover shows at once", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/proofs/careerpath");
  await expect(page.locator("html")).not.toHaveAttribute("data-motion", /./);
  await expect(page.locator(".cover-text")).toHaveCSS("opacity", "1");
  const animations = await page.evaluate(() => document.getAnimations().length);
  expect(animations).toBe(0);
});
