import { defineConfig, devices } from "@playwright/test";

/*
 * Browser checks for the site (see docs/CHECKS.md). They run against the
 * production build, on the two sizes from the design system's review
 * checklist: a laptop (1280px) and a phone (375px).
 *
 *   npm run build && npm test
 */

const PORT = 3200;
const CI = !!process.env.CI;

export default defineConfig({
  testDir: "tests",
  // tests/unit/ holds the Vitest unit tests (npm run test:unit).
  testIgnore: "unit/**",
  fullyParallel: true,
  forbidOnly: CI,
  retries: CI ? 1 : 0,
  // In CI a missing baseline is a failure, never silently created: new
  // baselines come from the "Update visual baselines" workflow.
  updateSnapshots: CI ? "none" : "missing",
  reporter: CI
    ? [["github"], ["html", { open: "never" }]]
    : [["list"], ["html", { open: "never" }]],
  // One baseline image per screen size and operating system: fonts render
  // slightly differently on Windows and Linux. Only the Linux ones (made in
  // CI) are committed.
  snapshotPathTemplate:
    "{testDir}/__screenshots__/{projectName}/{arg}-{platform}{ext}",
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: "disabled" },
  },
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "laptop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
      },
    },
    {
      name: "phone",
      use: {
        ...devices["Pixel 7"],
        viewport: { width: 375, height: 812 },
        deviceScaleFactor: 1,
      },
    },
  ],
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !CI,
    timeout: 60_000,
  },
});
