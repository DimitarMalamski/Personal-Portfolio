# Portfolio of Dimitar Malamski

A personal site written like a math paper in a school notebook ("Drawn by
math"). Next.js 16, React 19, Tailwind 4. Live at dimitarmalamski.com,
deployed by Vercel from `main`.

## Read before changing anything

The rules are in `docs/` (start with `docs/README.md`). Order of authority:
`docs/FACTS.md` > `docs/DESIGN_SYSTEM.md` > `docs/CONTENT_STYLE.md` > code.

## Hard rules

- **Facts:** nothing goes on the site unless it is in `docs/FACTS.md`. Never
  invent or embellish a fact; ask Dimitar. Only he changes FACTS.md.
- **Design:** only tokens for colour, only the type scale, existing
  components first. A new component is documented in DESIGN_SYSTEM.md §5
  and shown on `/system` in the same branch.
- **Git:** follow `docs/WORKFLOW.md`. One `<type>/<name>` branch per change,
  from `redesign/drawn-by-math`, in its own worktree; Conventional Commits.
- **Never push, merge into `main`, or deploy without Dimitar's explicit OK.**
- **Checks:** `npm run check` must pass before review (`docs/CHECKS.md`).

## Where things go

```
src/
  app/          routes only: pages, metadata, OG image, sitemap
  features/     one folder per part of the site, with its components and CSS
    hero/  definition/  theorems/  open-problems/  references/
    project-page/  system/ (the /system appendix: examples.ts, parts/)
    method/ (the /how-its-made agent canvas, read from .claude/agents/)
  components/   shared building blocks (Paper, MarginNote, Marked, Navbar…)
  styles/       shared CSS (tokens, ink, layout, print); globals.css imports
                every CSS file in cascade order
  data/         content (from docs/FACTS.md): profile, projects, path, builds
  lib/          pure logic with no UI (Fourier series, the hero path, dates)
  config/       site.ts (address, repo) and palette.ts (colours for the OG
                image, icon and theme colour); never spell these out elsewhere
  hooks/        shared React hooks
tests/          Playwright browser checks; visual baselines in __screenshots__
scripts/        dev scripts (shots.mjs)
docs/           the rules, specs, decisions and inspiration
```

- A new part of the site gets its own `src/features/<part>/` folder; its CSS
  file goes there too and is added to `src/app/globals.css` at the right
  place in the cascade.
- Something used by two or more parts moves to `src/components/` (and its
  CSS to `src/styles/`).
- Node 22 (`.nvmrc`), the same as CI.

## Commands

```
npm run dev          # local development
npm run check        # lint, types, unit tests, build, browser checks
npm run test:unit    # unit tests for the maths (fast)
npm run format       # format the code (Prettier; run before committing)
npm run knip         # unused files, exports and packages
npm run lighthouse   # speed and quality budget (after a build)
npm run shots -- /   # screenshots for review, saved to .shots/
```

## Design changes with agents

Use `/design-change <request>`, or the agents in `.claude/agents/` directly.
See `docs/AGENTS.md`. How the code fits together: `docs/ARCHITECTURE.md`.
