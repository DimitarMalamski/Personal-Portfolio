# Checks

Automatic checks that catch mistakes before anyone has to look. They turn
the rules in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) into things a computer can
test, on every page, on a laptop (1280px) and a phone (375px), in light and
dark mode.

## What is checked

| Check | Tool | Fails when |
|---|---|---|
| Lint | ESLint | The code breaks a lint rule. |
| Format | Prettier (`.prettierrc.json`) | The code is not formatted. Run `npm run format`. Markdown is left as written. |
| Types | TypeScript | The code has a type error. |
| Unused code | Knip | A file, export or package is no longer used. |
| Maths | Vitest (`tests/unit/`) | A pure function gives a wrong result: the Fourier series, the path graph's layout, dates and semester states. |
| Build | Next.js | The site does not build. |
| Accessibility | axe (`tests/a11y.spec.ts`) | Any page breaks WCAG 2.2 AA: contrast, labels, headings, keyboard names. |
| Pages | Playwright (`tests/pages.spec.ts`) | A page has an error, scrolls sideways, hides content without JavaScript or with reduced motion, shows a colour below AA on `/system`, or exposes the `/draw` tool. |
| Looks | Playwright (`tests/visual.spec.ts`) | The home page, a proof page or `/system` looks different from its approved picture (the baseline). |
| Speed and quality | Lighthouse (`lighthouserc.json`) | Performance is under 90, accessibility or SEO under 100, best practices under 95, the main content takes over 2.5 s to show, or the layout jumps. |

New pages are checked automatically: the list comes from the project data
(`tests/routes.ts`).

## Running them on your computer

```
npm run check          # lint, types, unit tests, build and all browser checks
npm run test:unit      # only the unit tests (fast, no build needed)
npm run format         # format the code with Prettier
npm run knip           # list unused files, exports and packages
npm run lighthouse     # speed and quality (needs a build first)
npm test               # only the browser checks (needs a build first)
```

The first time, install the test browser with `npx playwright install
chromium`. If a check fails, `npx playwright show-report` opens a page that
shows what went wrong, with pictures.

Lighthouse needs Chrome or Edge. If it cannot find one, point it to Edge:
`$env:CHROME_PATH = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"`.

## On GitHub

`.github/workflows/checks.yml` runs everything on every pull request and on
every push to `main` or a `redesign/` branch. Each part shows up as its own
tick or cross:

- **Lint, types and build**
- **Browser checks (accessibility, pages, visual)**: if it fails, download
  the `playwright-report` from the run's page to see why.
- **Lighthouse budget**: the full reports are kept as `lighthouse-reports`.

## Visual baselines

A visual check compares a screenshot with an approved picture. Fonts render
slightly differently on Windows and Linux, so each system has its own
pictures. Only the Linux ones are committed, because GitHub runs Linux.

After an **intended** visual change, the old pictures are out of date:

1. Push the branch and open a pull request.
2. Add the label `update-baselines` to the pull request. GitHub makes new
   pictures on Linux and commits them to the branch. (Once this workflow is
   on `main`, **Actions → Update visual baselines → Run workflow** works
   too.)
3. Look at the new pictures in that commit. Approving them means "this is
   how the site should look now".
4. Re-run the Checks on the pull request (GitHub does not start them again
   by itself after a commit made by a workflow), then remove the label.

The very first baselines are made the same way.

On your own computer, `npm run test:update` refreshes the Windows pictures
(they stay local).

## Why Lighthouse uses real throttling

Lighthouse can either estimate a slow phone (simulated) or really slow the
network and CPU down (devtools). On a fast local server the estimate
reported 3.2 s for the main heading, while the heading actually appeared
with the very first paint. Real throttling measures what a visitor on a slow
phone would see: about 1.9 s. See
[decision 0003](decisions/0003-automatic-checks.md).
