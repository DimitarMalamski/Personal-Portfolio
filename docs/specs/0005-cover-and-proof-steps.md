# 0005. Project pages: a cover, then the proof as steps

- **Status:** approved by Dimitar (December 8, 2026), from the clickable
  mockup ("I like the proof as steps one… I like the cover page idea, we
  can also use that", then "yes, build it for all projects").
- **Pages:** `/proofs/[slug]` (all 8 projects), `/system`,
  `DESIGN_SYSTEM.md`.
- **Mockup:** `C:\Users\Lenovo\AppData\Local\Temp\claude\s\736069203904\scratchpad\mock\ui-ideas.html`,
  the first button "Your pick: cover + steps" (served at
  http://localhost:3210/ui-ideas.html while the mockup server runs). Its
  CareerPath content and figures are rough; the layout and behaviour are
  what was approved.

## Goal

A project page opens like the cover of a chapter, then reads as a short
proof: a few numbered steps, each with its evidence one click away, so a
visitor sees the argument first and the pictures when they want them,
with no empty columns beside long images.

## Design

### 1. The cover

- The first thing on the page, below the navbar: a block about one window
  tall (`min-height: calc(100svh - <navbar height>)`), content centred.
- The project's own rose (`rosePath(slug, …)`, as on its plate), large
  (about 320 px on a laptop, 220 px on a phone), in `--pen`, **draws
  itself** with the existing `ink-draw` treatment.
- Under it, appearing after the rose (a short fade, about 0.5 s, starting
  as the rose nears its end): the statement label ("Theorem 2.3") in
  `--graphite`, the title as the page's `h1` at display size, and the
  theorem in italics `--graphite`.
- At the bottom of the cover, a small "scroll to read ↓" in `--graphite`,
  a link to `#proof` (the steps), with a gentle bob. Hidden in print.
- "← All projects" (to `/#projects`) sits at the top left of the cover,
  on the content's left edge, as today.
- The title is **not repeated** below the cover. After the cover comes the
  rest of today's title block without the big title: the label in the
  margin, the meta line, `CameFrom` and `LeadsTo`.
- Content must never wait for the animation: the title and theorem are in
  the HTML and readable at once without JavaScript; with reduced motion
  everything is shown at once.

### 2. The proof as steps

Replaces today's order (lead screenshot, proof text, diagram, extra
figure, gallery). The project's `proof` lines in `projects.ts` become
numbered steps; no wording changes.

- `id="proof"`, the margin label "Proof." (where the label column is).
- A vertical `--pen` hairline on the left joins the steps; each step has a
  numbered circle (1, 2, 3…) on the line, `--pen` outline on `--paper`.
- The step's text is the proof line (with `Marked`), at body size and
  measure (about 40 rem).
- A step that has **evidence** (figures, below) can be opened and closed.
  Build it on `<details>`/`<summary>` so it works without JavaScript and
  with the keyboard. The summary is the step text plus a small toggle
  "show the evidence ↓" / "hide ↑" in `--pen`. When open, the circle fills
  with `--pen` and its number turns `--paper`. A step without evidence is
  plain text, with no toggle.
- **The first step with evidence is open** when the page loads; the rest
  are closed.
- Opening a step reveals its figures below its text, using the full
  content width as figures do today (screenshots, diagram, charts). A
  short fade and slide (transform and opacity only); none with reduced
  motion.
- After the last step: "Built with …" (as today), then ∎ (`Qed`) at the end
  of the line, and a small control "open all steps" / "close all steps"
  (needs JavaScript, so it is not rendered or is hidden without it).
- A hand note beside the first step on wide screens: "click a step / to
  see its evidence".
- Figures keep their numbers in reading order (counting closed steps
  too), their captions, `InkShot` (ink, colour on hover, click to zoom),
  `BuildDiagram`, `ProofChart` and `ProjectFigure`, unchanged.
- Opening a step by a link to a figure inside it, or by the browser's
  find-in-page, should open it (native `<details>` does the second).
- Below the steps: the project's links, then "← Previous project" / "Next
  project →", as today.

### 3. Which evidence goes with which step

Add a `step` number (1-based, the proof line it supports) to each figure
in `src/data/builds.ts` (lead screenshot and gallery, diagram, extra) and
for the chart in `projects.ts` (or in builds.ts, whichever is cleaner). A
step may have several figures, shown in this order: screenshots, diagram,
chart, extra figure.

| Project | Step 1 | Step 2 | Step 3 | Step 4 |
|---|---|---|---|---|
| CareerPath | diagram; lead screenshot + gallery | test pyramid | **new:** the CI pipeline (below) | none |
| Eventflow | lead screenshot + gallery | diagram | none | |
| Runway AI Stylist | lead screenshot; diagram | none | the accuracy chart | none |
| AI log diagnostics | diagram | none | none | none |
| Nanko | none | diagram | none | |
| Student Dropout Predictor | diagram | the dropout numbers | none | |
| SOFFT Dashboard | none | none | diagram | |
| Blooms & Bakes | diagram | none | | |

A project whose step 1 has no evidence opens its first step that has.

**New figure, CareerPath step 3: the pipeline.** A small row of boxes in
the `BuildDiagram` style (or reuse `BuildDiagram` with a one-row layout):
the real stages of the GitLab pipeline, in their real order, read from
`D:\Fontys\Year 2\Semester 3\Individual project\CareerPath\careerpath\.gitlab-ci.yml`
and the files it includes (`.gitlab/ci/*.yml`). Group jobs into a few
stages (at most about 6 boxes) so it stays readable; show where SonarQube,
Trivy and the Docker image come in. Caption: "Figure n. The CI pipeline,
from the project's .gitlab-ci.yml." Add what you read to `docs/FACTS.md`
as **sourced** with the file names, in the "Build" entry for CareerPath,
and list it in your report. If the stages are not clear from the files,
skip this figure and say so.

## States

- **Laptop (1280px) / wide (1440px+):** as the mockup; label column and
  red margin line as today; open figures to the right gutter.
- **Phone (375px):** cover about 80svh with a smaller rose; steps in one
  column, the circles smaller (about 32 px); figures full width; the
  diagram as today (scrolls sideways).
- **Light and dark:** tokens only; the filled circle reads in both.
- **Reduced motion:** the rose is drawn at once, the title shows at once,
  no bob, no open/close animation.
- **Without JavaScript:** cover fully visible (rose drawn), `<details>`
  open and close natively; "open all steps" not shown.
- **Keyboard and screen reader:** each summary is a focusable control with
  its step number and text in its name; its state is announced (native
  `<details>`); focus ring visible; the scroll cue is a normal link; one
  `h1` (in the cover).
- **Print:** no cover (just the label, title and theorem at the top), all
  steps open, no toggles, no hand notes.
- **Performance:** only images in the step that is open at load may be
  `priority`; images in closed steps load lazily. Lighthouse budgets must
  still pass.

## Text

New sentences: "scroll to read ↓", "show the evidence ↓", "hide ↑", "open
all steps", "close all steps", the hand note "click a step / to see its
evidence", and the pipeline caption. Everything else is existing text from
`projects.ts`, `builds.ts` and `FACTS.md`.

## Acceptance criteria

1. Every project page starts with its cover (its own rose drawing, then
   label, title, theorem) and the title appears once.
2. Every proof line is a numbered step; steps with evidence open and
   close (mouse, keyboard, no JS); the first step with evidence is open at
   load; "open all steps" works.
3. Each figure sits in the step given in the table; figure numbers run in
   reading order.
4. CareerPath has the pipeline figure, with its facts in FACTS.md as
   sourced (or the report says why not).
5. Phone, dark, reduced motion, no-JS and print behave as above.
6. `npm run check` and `npm run lighthouse` pass; tests cover: the cover
   and single `h1`, opening and closing a step, the first-open rule,
   "open all steps", no sideways scroll on any project page; win32
   baselines updated on purpose.
7. `DESIGN_SYSTEM.md` §5 has the new pieces (the cover, the proof steps)
   with examples on `/system`.
