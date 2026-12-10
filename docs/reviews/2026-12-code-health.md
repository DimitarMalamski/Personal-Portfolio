# Code health review, December 2026

Branch reviewed: `redesign/drawn-by-math` at f0d4f84 (after #4). About 9,800
lines of TypeScript, 22 client components, 4 runtime dependencies.

## What is already good

- **Feature folders** (`src/features/<part>/`) with their own components and
  CSS; the only cross-feature imports are from `/system`, the style guide,
  which is meant to show everything.
- **Content apart from UI**: facts live in typed files in `src/data/`, and
  pages read them; nothing about Dimitar is written inside a component.
- **Design tokens** as CSS variables, with a light and a dark set.
- **Checks**: unit tests, axe in both themes, page checks, visual baselines,
  Knip (unused code), Prettier, ESLint, all in CI.
- **Decisions written down**: specs, decision records, the design system.
- Strict TypeScript; no `any`, no `@ts-ignore`; the three ESLint
  exceptions each say why.

## Findings, most important first

| # | Finding | Why it matters | Fix | Size |
|---|---|---|---|---|
| 1 | **Colours copied by hand** in 5 places outside the tokens: `opengraph-image.tsx`, `apple-icon.tsx`, `layout.tsx` (theme colour), `paper-objects.css`, `print.css`. | A palette change would miss them; the share image and icon would keep the old colours. | One `tokens.ts` that the CSS variables and these files all use. | S |
| 2 | **Site and repo address written 13 times.** | A new domain or a renamed repo means 13 edits, easy to miss one. | `src/config/site.ts` with `SITE_URL` and `REPO_URL`. | S |
| 3 | **Text sizes as raw numbers** (`text-[0.9375rem]` 43 times, five other sizes, `max-w-[38rem]` 11 times). | The type scale exists in the design system but not in code; changing "small text" means a search-and-replace. | Name them in the Tailwind theme (`text-small`, `max-w-measure` …). | M |
| 4 | **Logic in a route file**: `app/proofs/[slug]/page.tsx` (328 lines) builds each page's evidence steps itself (`evidence()`, ~120 lines). Date logic lives in `data/profile.ts`. | Routes should only wire things together; logic there can't be reused or unit tested easily. | Move `evidence()` to `features/project-page/`, date helpers to `lib/dates.ts`. | S |
| 5 | **Large client components**: `AgentCanvas` (454 lines: dragging, the run, the details card), `GoldenSpiral` (404), `PathGraph` (397). | Hard to read and change; one bug fix touches everything. | Split into hooks (`useDrag`, `useExampleRun`) and smaller parts. | M |
| 6 | **Facts and drawing coordinates in one file**: `data/builds.ts` (842 lines) holds both what a project is made of and where each box sits. | Editing a fact means scrolling past geometry; content can't move to a CMS or another framework on its own. | Split into content and layout; optionally content as JSON/Markdown with a schema check. Only worth it if a CMS or a framework switch is likely. | L |
| 7 | **The link style repeated** (7 copies of the same class string; pages import it from `features/system`). | Small drift risk; a page depends on the style guide's folder. | A shared `TextLink` component. | S |
| 8 | **Data is not checked**: nothing tests that every project has a build, every screenshot file exists, every link target exists. | A typo shows up only on the live page. | A unit test over `src/data/`. | S |
| 9 | Small: the `AGENTS.md` Next.js generates is still uncommitted (keep or turn off); new terminal tabs start on Node 20 while the project asks for 22 (`nvm alias default 22`). | Noise, and a dev server on the wrong Node. | Decide; set the default. | XS |

## "What if we switch suddenly?"

- **A new design or palette:** after fixes 1 and 3, one file changes it.
  Today it is about 6 files and ~70 class names.
- **A new domain or repo:** after fix 2, one line.
- **A new framework** (e.g. leaving Next.js): the data, `lib/` and the CSS
  move as they are; components are React and would need rewriting only if
  the new framework isn't React. Fix 6 makes the content fully portable.
- **A CMS** for project texts: needs fix 6 first.

## Done (branch refactor/code-health)

1, 2, 4, 7, 8 and 9 are fixed: `src/config/site.ts` and `src/config/palette.ts`;
the project page's logic in `features/project-page/figurePlan.ts` (tested)
and `StepFigures.tsx`, so the route is 124 lines instead of 328; date
helpers in `lib/dates.ts`; a `text-link` utility; `tests/unit/data.test.ts`
checks the data, the palette and that no component spells out a colour or
the address; `AGENTS.md` (written by Next.js for AI agents) is committed.
Every visual baseline still matches, so nothing changed on screen. Still
open: 3 and 5 (next), 6 (only if needed).

**Then (branch refactor/type-scale-and-splits):** 3 and 5 are fixed. The
scale has names (`text-small` …, a hand scale, `max-w-measure`); the four
off-scale sizes moved onto it, and the agent canvas now follows the rules
it broke (no monospace, small caps instead of tracked capitals, sizes on
the scale). `GoldenSpiral` keeps its drawing and its geometry moved to
`spiral.ts` (tested); `PathGraph` is split into `PathGraphSvg` and
`PathEventList`; `AgentCanvas` uses `useDragCards`, `useExampleRun` and
`AgentDetails`. The hero links' 36px words stay, as an approved exception.

## Recommendation

Do 1, 2, 4, 7, 8 and 9 now (small, low risk, one branch). Do 3 and 5 next.
Do 6 only if a CMS or framework switch becomes real.
