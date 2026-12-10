# Architecture

How the site is built and how its parts fit together. For how it should
**look**, see [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md); for how changes are
**made**, see [WORKFLOW.md](WORKFLOW.md) and [AGENTS.md](AGENTS.md); for
**why** things are the way they are, see [decisions/](decisions/).

## 1. In one picture

```mermaid
flowchart LR
  facts["docs/FACTS.md<br/>(every fact, checked)"] --> data["src/data/<br/>profile, projects,<br/>path, builds"]
  agents[".claude/agents/*.md"] --> method["features/method/<br/>(read at build time)"]
  config["src/config/<br/>site, palette"] --> app
  data --> features["src/features/&lt;part&gt;/<br/>components + CSS"]
  lib["src/lib/<br/>pure logic"] --> features
  components["src/components/<br/>shared blocks"] --> features
  method --> app
  features --> app["src/app/<br/>routes"]
  app --> build["next build<br/>static HTML + a little JS"]
  build --> vercel["Vercel<br/>dimitarmalamski.com"]
  tests["tests/ + CI"] -. checks .-> build
```

The whole site is **built ahead of time**: every page is plain HTML made at
build time, with a small amount of JavaScript for the interactive parts.
There is no server code on the live site, no database and no tracking.

## 2. Principles

1. **Static first.** Pages are made when the site is built, so they are
   fast, cheap to host and can't break at runtime.
2. **Works without JavaScript.** Everything can be read with JavaScript off;
   JavaScript only adds motion and interaction (*progressive enhancement*).
3. **One source of truth.** Every fact comes from `docs/FACTS.md` through
   `src/data/`; every colour and size from the tokens; the site address from
   `src/config/site.ts`; the agents figure from the agents' own files. Tests
   fail if a copy drifts.
4. **Small, separate parts.** One folder per part of the site; logic apart
   from markup, so it can be tested on its own.

## 3. The folders and what may use what

```
src/
  app/          routes only: pages, metadata, sitemap, share image, icons
  features/     one folder per part of the site, with its components and CSS
    hero/  definition/  theorems/  open-problems/  references/
    project-page/  method/  system/
  components/   blocks shared by several parts (Paper, Proof, MarginNote, Navbar…)
  hooks/        shared React hooks (scroll progress, theme, reduced motion)
  lib/          pure logic with no UI (Fourier series, the hero path, dates)
  data/         the content, typed (from docs/FACTS.md)
  config/       the site address, the repo, the palette for images
  styles/       shared CSS: tokens, ink, layout, print
tests/          browser checks (Playwright), unit tests (Vitest), baselines
docs/           design system, facts, specs, decisions, reviews, this file
```

Imports only point **down** this list:

| Folder | May import | Never imports |
|---|---|---|
| `app/` | everything below | — |
| `features/<part>/` | its own folder, `components/`, `hooks/`, `lib/`, `data/`, `config/` | another part's folder (only `/system`, the style guide, shows other parts) |
| `components/` | `hooks/`, `lib/`, `data/`, `config/` | `features/` |
| `lib/` | `data/` | React, `features/`, `components/` |
| `data/`, `config/` | nothing from `src/` | — |

## 4. Pages and how each is made

| Route | What it is | Made |
|---|---|---|
| `/` | The paper: hero, §1 Definition, §2 Theorems, §3 Open problems, §4 References | at build time |
| `/proofs/[slug]` | One page per project (8 today), from `data/projects.ts` and `data/builds.ts` | at build time, one per project (`generateStaticParams`) |
| `/how-its-made` | Appendix A: the agents as an interactive canvas | at build time; reads `.claude/agents/*.md` |
| `/system` | Appendix N: the living style guide (not indexed) | at build time |
| `/opengraph-image`, `/apple-icon`, `/icon.svg` | Share image and icons, drawn from the same data and palette | at build time |
| `/sitemap.xml`, `/robots.txt` | For search engines | at build time |
| `/draw`, `/draw/save` | A local tool to record the hero drawing; writes `src/data/drawing.ts` | **development only**; 404 / refused on the live site |

### Server and browser

Components run **on the server at build time** unless they start with
`"use client"`. Only these run in the browser, each for a reason:

| Why it needs the browser | Components |
|---|---|
| Scroll position | `PathGraphPin`, `ScrollFrame`, `PlateStrip`, `useScrollProgress`, `useActiveSection` |
| Pointer and keyboard | `AgentCanvas`, `BuildDiagram`, `GoldenSpiral`, `ProofChart`, `ProofStepsControl`, `CitePreview`, `Navbar` |
| Browser features | `CopyButton` (clipboard), `PaperPlane` (opens the email app), `ThemeToggle` + `useTheme` (saved choice), `InkReveal` (seeing what is on screen), `InkShot` (image loading), `NameFit` (measuring text), `TokenSwatches` (reading live CSS) |
| Local tool | `DrawPad` |

Anything that can be worked out in advance is, on the server: for example
which semester is "now" on the golden spiral, or where each label on the
path graph goes. So the page never flashes or jumps when JavaScript starts.

### Before the first paint

A tiny script in `app/layout.tsx` runs before anything shows and sets three
flags on `<html>`:

- `data-js`: JavaScript works, so show controls that need it.
- `data-theme`: the visitor's saved light or dark choice, so it never
  flashes the wrong theme.
- `data-motion`: the visitor has not asked for reduced motion, so things may
  move. Without it, every drawing is simply complete.

## 5. Styling

- **Tailwind CSS 4** for layout and spacing in the markup, plus one CSS file
  per part for anything more (`features/<part>/<part>.css`).
- `app/globals.css` imports every CSS file **in cascade order**.
- **Tokens** in `styles/base.css`: colours (light and dark), the type scale
  by name (`text-small` …), the hand scale and the reading measure. Never a
  raw colour or size (DESIGN_SYSTEM §2). Places that can't read CSS (the
  share image, the icon) use `config/palette.ts`; a test keeps them equal.
- Figures are SVG drawn in their own units and scaled to fit, so they stay
  sharp and readable at any width.

## 6. Content

1. A fact is written in `docs/FACTS.md` first, marked as confirmed.
2. It goes into a typed file in `src/data/`; TypeScript checks its shape.
3. Components read it; no fact is ever typed inside a component.
4. `tests/unit/data.test.ts` checks the data holds together (screenshots
   exist, links point at real projects, every figure has a proof step), and
   the fact-checker agent checks the words against FACTS.md.

## 7. Quality gates

| Where | What runs |
|---|---|
| Your computer | `npm run check`: lint, types, unit tests, build, browser checks (`npm run format:check` and `npm run knip` separately) |
| Every pull request (GitHub Actions) | all of those plus format and Knip (unused code), in three jobs, and a **Lighthouse budget** (speed, accessibility, best practices, SEO) |
| Label `update-baselines` | a bot re-takes the visual screenshots on Linux and commits them; then the checks need one more push to run |

Browser checks: no errors and no sideways scrolling on every page, axe
accessibility in both themes, the behaviour of the hero, the project
pages, §3's spiral and §4's references, and visual
screenshots of key pages on a laptop and a phone. Details in
[CHECKS.md](CHECKS.md).

Lighthouse in CI varies a little between runs; the home page sits near the
0.9 speed limit. If only that check fails, re-run it before looking for a
cause.

## 8. Recipes

**Add a project**
1. Add its facts to `docs/FACTS.md`.
2. Add it to `projects` in `src/data/projects.ts` (its `uses` axioms, and
   its semester in `fontysSemesters` in `profile.ts` if it is from Fontys).
3. Optional: screenshots in `public/projects/<slug>/`, a plate in
   `public/plates/`, and a build diagram in `src/data/builds.ts`.
4. Its page, plate, path-graph dot and checks appear on their own.

**Add a page**
1. `src/app/<route>/page.tsx`, using `NotebookColumn` and `Footer`.
2. Its parts in `src/features/<part>/`.
3. Add it to `tests/routes.ts` (accessibility and page checks) and, if it
   matters visually, to `tests/visual.spec.ts`; add it to the sitemap.

**Change a colour, a size, the domain**
- Colour: `styles/base.css` (and `config/palette.ts` if it is ink, pen,
  margin, graphite or paper; the test says if you forgot).
- Size: the scale in `styles/base.css`; components use the names.
- Domain or repository: `config/site.ts` (and the host in `print.css`).

**Add an agent**
1. Its file in `.claude/agents/<name>.md` (name, description, tools, model).
2. Its place on the canvas in `features/method/flow.ts` (`NODES`, `EDGES`).
3. `docs/AGENTS.md`. The unit test fails until the canvas and the files
   agree.

## 9. Stack

Next.js 16 (App Router, Turbopack) and React 19 with the React Compiler;
TypeScript (strict); Tailwind CSS 4; Playwright with axe, Vitest,
Lighthouse CI, Knip, ESLint and Prettier; GitHub Actions; Vercel. Node 22.
Runtime dependencies: `next`, `react`, `react-dom` and `lucide-react`
(icons) only.
