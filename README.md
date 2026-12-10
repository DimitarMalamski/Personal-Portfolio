# Personal Portfolio: "Drawn by math"

My portfolio, written like a math paper in a school notebook: the projects
are theorems with proofs, the plans are open problems, and every figure is
drawn by math (rose curves, a golden spiral, my path as a graph).

Live: [dimitarmalamski.com](https://dimitarmalamski.com/)

## Stack

- Next.js 16 (App Router) and React 19, with the React Compiler
- TypeScript, Tailwind CSS 4
- Playwright (with axe for accessibility), Vitest, Lighthouse CI, Knip and
  Prettier for checks
- GitHub Actions for CI, Vercel for hosting

## Running locally

Node 22 (see `.nvmrc`).

```bash
npm install
npm run dev          # http://localhost:3000
npm run check        # lint, types, unit tests, build and browser checks
npm run lighthouse   # speed and quality budget (after a build)
npm run shots -- /   # screenshots for review, saved to .shots/
```

## How the code is organised

```
src/
  app/          routes: pages, metadata, OG image, sitemap
  features/     one folder per part of the site, with its components and CSS
                (hero, definition, theorems, open-problems, references,
                project-page, system)
  components/   shared building blocks
  styles/       shared CSS; app/globals.css imports every CSS file in order
  data/         the content: profile, projects, path, builds
  lib/          pure logic with no UI
  config/       the site address, the repo and the palette for images, in one place
  hooks/        shared React hooks
tests/          browser checks and visual baselines
docs/           design system, facts, specs, decisions
```

How the code fits together is in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).
The rules for changing the site are in [`docs/`](docs/README.md): the design
system (also shown live at `/system`), the facts, the writing style, the
checks and the workflow.

## Author

Dimitar Svetoslavov Malamski, Software Engineering student in Eindhoven, the
Netherlands. [GitHub](https://github.com/DimitarMalamski) ·
[LinkedIn](https://www.linkedin.com/in/dimitar-malamski-a00253238/)
