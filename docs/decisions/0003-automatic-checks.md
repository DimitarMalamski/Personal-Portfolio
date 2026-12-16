# 0003. Automatic checks on every change

- **Status:** accepted
- **Date:** December 2026
- **Context:** the design system (0002) says how the site should look and
  behave, but rules on paper only help if someone checks them. With AI
  agents making changes, checking by eye every time does not scale, and
  some problems (contrast, screen reader labels) are easy to miss by eye.
- **Decision:** every change runs automatic checks, locally with
  `npm run check` and on GitHub with Actions: ESLint, TypeScript and the
  build; Playwright with axe for accessibility on every page; Playwright
  for page health and visual snapshots; Lighthouse for speed and quality.
  They run on a laptop and a phone size, in light and dark mode.
  Lighthouse measures with real (devtools) throttling.
- **Alternatives:**
  - Cypress instead of Playwright: Playwright has screenshot comparison
    built in and runs faster in parallel.
  - A paid visual-review service (Chromatic, Percy): useful for teams, too
    much for a personal site. Committed baselines do the same job.
  - Lighthouse's simulated throttling: on a fast local server it reported
    3.2 s for a heading that appeared at the first paint, so it would fail
    for the wrong reason.
- **Consequences:** a change that breaks a rule shows a red cross on GitHub
  before anyone reviews it. Intended visual changes need new baselines (see
  [CHECKS.md](../CHECKS.md)), which is one extra step, but it is also the
  moment the new look gets approved. The checks already caught two real
  bugs when they were added: the proof chart hid its points from screen
  readers, and the chart on `/system` had two captions.
