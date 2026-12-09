import { expect, test, type Page } from "@playwright/test";
import { pathEvents } from "../src/data/path";
import { decimalYear } from "../src/data/profile";

/*
 * The first screen (spec 0008): the name fills its column on one line and
 * is the only h1; Figure 0 shows the nine events, links the projects,
 * marks now from the date, is complete without motion or JavaScript, and
 * is pinned and drawn with scroll from tablets up with motion.
 */

const sideways = () =>
  document.documentElement.scrollWidth - document.documentElement.clientWidth;

const PROJECT_LINKS = [
  "/proofs/eventflow",
  "/proofs/careerpath",
  "/proofs/runway",
  "/proofs/dropout-predictor",
  "/proofs/keenfinity",
];

/** The figure drawn for this screen size (the others are display: none). */
const shownGraph = (page: Page) => page.locator("#top .pg-svg:visible");

const opacities = (page: Page) =>
  shownGraph(page)
    .locator(".pg-event")
    .evaluateAll((els) => els.map((e) => Number(getComputedStyle(e).opacity)));

test("the name is the only h1 and fills its column on one line", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "laptop", "sizes are set by hand here");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [375, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("h1")).toHaveCount(1);
    // Read once: the letters are hidden from screen readers, the name is not.
    await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
      "Dimitar Malamski",
    );

    // Wait until NameFit has run (after hydration) and the name fits.
    await expect
      .poll(() =>
        page
          .locator("h1.big-name")
          .evaluate((h) => h.scrollWidth - h.clientWidth),
      )
      .toBeLessThanOrEqual(0);
    const fit = await page.locator("h1.big-name").evaluate((h) => {
      const letters = h
        .querySelector(".big-name-letters")!
        .getBoundingClientRect();
      return {
        column: h.clientWidth,
        overflow: h.scrollWidth - h.clientWidth,
        width: letters.width,
        height: letters.height,
        size: parseFloat(getComputedStyle(h).fontSize),
        k: h.style.getPropertyValue("--name-k"),
      };
    });
    expect(fit.overflow, `overflows at ${width}px`).toBeLessThanOrEqual(0);
    expect(
      Math.abs(fit.width - fit.column) / fit.column,
      `fills ${width}px (${JSON.stringify(fit)})`,
    ).toBeLessThan(0.01);
    expect(fit.height, `one line at ${width}px`).toBeLessThan(fit.size * 1.5);
    expect(await page.evaluate(sideways)).toBeLessThanOrEqual(0);
  }
});

test("the graph shows the nine events and links the projects", async ({
  page,
}) => {
  await page.goto("/");
  const graph = shownGraph(page);
  await expect(graph).toHaveCount(1);
  await expect(graph.locator(".pg-event")).toHaveCount(pathEvents.length);
  expect(pathEvents).toHaveLength(9);

  if (await page.locator("#top .pg-list").isVisible()) {
    // Phones: numbers on the dots, the events in a list under the figure.
    const items = page.locator("#top .pg-list li");
    await expect(items).toHaveCount(9);
    for (const [i, e] of pathEvents.entries()) {
      await expect(items.nth(i)).toContainText(e.title);
      await expect(items.nth(i)).toContainText(e.note);
    }
    const hrefs = await page
      .locator("#top .pg-list a")
      .evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    expect(hrefs).toEqual(PROJECT_LINKS);
  } else {
    for (const e of pathEvents) {
      const event = graph.locator(`.pg-event[data-event="${e.id}"]`);
      await expect(event).toContainText(e.title);
      await expect(event).toContainText(e.note);
    }
    const hrefs = await graph
      .locator("a")
      .evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    expect(hrefs).toEqual(PROJECT_LINKS);
  }
  // Screen readers get the nine events as a list at every size: the one
  // on phones, a hidden one where the labels show.
  const list = (await page.locator("#top .pg-list").isVisible())
    ? page.locator("#top .pg-list")
    : page.locator("#top ol.sr-only");
  await expect(list.locator("li")).toHaveCount(9);
});

test("now follows the build date: solid before, dashed after", async ({
  page,
}) => {
  await page.goto("/");
  const root = page.locator("#top .path-graph");
  const now = Number(await root.getAttribute("data-now"));
  // Built and tested on the same day (give or take a couple of weeks).
  expect(Math.abs(now - decimalYear(new Date()))).toBeLessThan(0.05);

  const graph = shownGraph(page);
  await expect(graph.locator(".pg-now")).toHaveCount(1);
  for (const e of pathEvents) {
    const event = graph.locator(`.pg-event[data-event="${e.id}"]`);
    if (e.at > now) await expect(event).toHaveAttribute("data-future", "true");
    else await expect(event).not.toHaveAttribute("data-future");
  }
  await expect(graph.locator(".pg-solid")).toHaveCount(1);
  await expect(graph.locator(".pg-future")).toHaveCount(1);
});

test("with reduced motion the graph is complete and not pinned", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#top .pg-stick")).not.toHaveCSS(
    "position",
    "sticky",
  );
  expect(await opacities(page)).toEqual(Array(9).fill(1));
  const offset = await shownGraph(page)
    .locator(".pg-solid")
    .evaluate((p) =>
      Number(getComputedStyle(p).strokeDashoffset.match(/-?[\d.]+/)?.[0]),
    );
  expect(offset).toBeLessThan(0.01);
  await expect(shownGraph(page).locator(".pg-hint")).toBeHidden();
});

test("without JavaScript the graph is complete", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("#top .pg-stick")).not.toHaveCSS(
    "position",
    "sticky",
  );
  expect(await opacities(page)).toEqual(Array(9).fill(1));
  await context.close();
});

test("with motion, from tablets up, the graph is pinned and draws with scroll", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "laptop", "phones show it complete");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator("#top .pg-stick")).toHaveCSS("position", "sticky");
  await expect(shownGraph(page).locator(".pg-hint")).toBeVisible();
  expect(await opacities(page)).toEqual(Array(9).fill(0));

  const pin = page.locator("#top .pg-pin");
  const end = await pin.evaluate((el) => {
    const box = el.getBoundingClientRect();
    return box.top + window.scrollY + box.height - window.innerHeight;
  });
  // Halfway: some events, not all.
  await page.evaluate((y) => window.scrollTo(0, y), end / 2);
  await expect
    .poll(async () => (await opacities(page)).filter((o) => o === 1).length)
    .toBeGreaterThan(0);
  expect((await opacities(page)).filter((o) => o === 1).length).toBeLessThan(9);

  // The end: everything, the hint gone.
  await page.evaluate((y) => window.scrollTo(0, y), end);
  await expect.poll(() => opacities(page)).toEqual(Array(9).fill(1));
  await expect(shownGraph(page).locator(".pg-hint")).toHaveCSS("opacity", "0");
  expect(await page.evaluate(sideways)).toBeLessThanOrEqual(0);
});

test("no sideways scroll on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(sideways)).toBeLessThanOrEqual(0);
});
