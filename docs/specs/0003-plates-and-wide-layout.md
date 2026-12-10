# 0003. Project plates and a wider page

- **Status:** approved by Dimitar (December 4, 2026), from the clickable
  mockup ("this is definitely better than the timeline we have right now.
  Do it please").
- **Pages:** home (§2 Theorems and the page width on wide screens),
  `/system` (new component example), `DESIGN_SYSTEM.md`.
- **Inspiration:** rauno.me (a row of large plates scrolled sideways, with a
  ruler above that shows where you are). The approved mockup is described
  below; it is not in the repo.

## Goal

A visitor sees every project at a glance as a large drawing they can sweep
through sideways, and the page uses the width of a big screen instead of
leaving wide empty bands on both sides.

## Design

### 1. Plates replace Figure 1 on the home page

- In §2, the Figure 1 time graph (`LemmaGraph`) is removed from the home
  page. The component stays in the code and on `/system`; nothing else
  about it changes.
- In its place: a **plate strip**, a new component `PlateStrip`.
  - One plate per project, **newest first** (the same order as the graph
    read from its newest end): AI log diagnostics, Nanko, Runway AI
    Stylist, Dropout Predictor, CareerPath, SOFFT Dashboard, Eventflow,
    Blooms & Bakes.
  - Above each plate, a small caption line in `--graphite`: on the left
    "Theorem 2.1" / "Lemma 2.5" (the statement's number), on the right its
    period ("Sep 2026 – Feb 2027").
  - The plate: a large rectangle on `--paper` with a `--rule` hairline,
    about 440 × 300 px on a laptop. Inside, the project's own **rose
    curve** (`rosePath` from `RoseCurve`, the same flower it has today)
    drawn large in `--pen`, upper part of the plate. At the bottom left:
    the title (display size) and the one-line theorem in italics
    `--graphite`. Under the theorem, one small line saying where it came
    from, as `CameFrom` already words it (for example "From Axiom A.3
    (Fontys ICT)"); no new wording.
  - Motion: the rose **draws itself** with a pen stroke (stroke-dash) the
    first time the plate scrolls into view; on hover or focus the plate
    rises 6 px and its hairline turns `--pen`. Only transform and colour
    animate.
  - Selecting a plate (click, Enter) goes to its statement below
    (`#theorem-<slug>`), like the graph nodes did.
  - The strip runs **edge to edge** of the window (full bleed), with its
    first plate lined up with the text column's left edge.
  - **Ruler** above the strip: a thin number line with small ticks, a
    longer tick and a year label per year (the years the projects span,
    newest on the left to match the order), and a `--margin` red window
    that shows which part of the strip is in view and moves as it scrolls.
    At the right end of the strip's header: "1 / 8", the number of the
    first plate in view. On the left: "Plates 1–8, newest first".
  - Moving through it: mouse wheel over the strip scrolls it sideways
    while it can still move (at either end the page scrolls normally);
    drag with the mouse; swipe on touch; the strip is a focusable region
    (reuse `ScrollFrame` for focus, the edge fades and the
    Earlier/Later buttons if it fits; otherwise match its behaviour). The
    pointer is a crosshair over the strip.
  - Scroll snap to plate starts (proximity, not mandatory).
- The intro sentence of §2 stays; the margin note ("point at a box / to see
  what led to it") is replaced by a hand note beside the strip header:
  "scroll, drag or / pick a plate" with its arrow, in the right-hand side
  space on wide screens.
- The two-way highlight between the graph and the statements is no longer
  needed on the home page (no graph there). Remove its home-page wiring
  only if nothing else uses it; `/system` keeps its example.
- The Figure 1 caption is replaced by: "**Figure 1.** The projects, newest
  first. Scroll sideways, or use the buttons; select a plate to go to its
  statement below." Without JavaScript the last part reads the same (links
  still work; the buttons are not shown, so the no-JS caption drops "or
  use the buttons").

### 2. A wider page on big screens

- From `xl` (1280 px) up, the page column grows: `NotebookColumn` widens so
  the red margin line and the section numbers move outward and the empty
  bands on each side shrink to roughly the 24 px gutter plus a small
  margin. Up to `lg` nothing changes.
- **Reading text keeps its measure** (about 38 rem, as today). Long lines
  are hard to read, so text never stretches; the extra width is used by:
  - the plate strip (full bleed),
  - margin notes (`MarginNote`), which sit in the right-hand space,
  - the front matter row under the hero (Now / Studying / Contact), which
    may spread across the wider column,
  - figures and charts in proofs, which may use up to the full column.
- The notebook grid background already covers the whole window; keep it.

## States

- **Laptop (1280px):** wide layout on; strip shows about 2.5 plates.
- **Wide (1440px and up):** strip shows about 3 plates; side bands small.
- **Phone (375px):** layout as today; the strip stays sideways (swipe),
  plates about 80% of the screen wide and 240 px tall, ruler kept, hand
  note hidden.
- **Light and dark:** tokens only; the rose and the red window read in
  both.
- **Reduced motion:** the rose is drawn at once, no rise on hover, no
  smooth scrolling.
- **Without JavaScript:** the strip is a plain sideways-scrolling row of
  links; the ruler window and "1 / 8" counter may be static.
- **Keyboard and screen reader:** each plate is a link named by its title
  and statement number; the strip is a labelled region ("Projects, newest
  first"); arrow keys scroll it when focused; visible focus ring.
- **Print:** the strip wraps into a grid of plates (two per row), no ruler.

## Text

All titles, theorem lines, periods and origins come from `projects.ts` and
`FACTS.md` as they are now. New sentences:
- Figure 1 caption, above.
- Hand note: "scroll, drag or / pick a plate".
- Strip header: "Plates 1–8, newest first" and the "n / 8" counter.
- Region label: "Projects, newest first".

## Acceptance criteria

1. The home page no longer shows the time graph; `/system` still does.
2. Eight plates, newest first, each with its own rose, number, period,
   title, theorem and origin; each goes to its statement.
3. Wheel, drag, swipe, keyboard and the buttons all move the strip; the
   ruler window and counter follow.
4. At 1440 px the side bands are much narrower than today; body text lines
   are no longer than today.
5. Phone, dark mode, reduced motion, no-JS and print behave as above.
6. `npm run check` passes; visual baselines updated on purpose (win32
   locally; Linux later through the `update-baselines` label).
7. `PlateStrip` is in `DESIGN_SYSTEM.md` §5 with an example on `/system`.

## Amendment 1: screenshots on hover (Dimitar, December 4, 2026)

Dimitar asked whether real pictures of the projects would be better than
the roses. Agreed: keep the rose on every plate, and add a real screenshot
for the projects that have one.

- Images (made December 4, 2026, 960 × 720 WebP, in `public/plates/`):
  - `runway.webp`: the live site's start page
    (outfit-recommendation-project.vercel.app).
  - `careerpath.webp`: the jobs page with match scores, from the
    CareerPath repo's `docs/design/` folder.
  - `eventflow.webp`: the calendar page, from the Eventflow repo's
    documentation screenshots.
- No screenshot for AI log diagnostics (confidential), Nanko (private
  client app), Dropout Predictor (a model, no screen), SOFFT Dashboard
  (client data) and Blooms & Bakes (none yet). They keep the rose only.
- Behaviour: on hover or keyboard focus of a plate that has a screenshot,
  the screenshot fades in over the drawing area of the plate (above the
  title block, which stays readable), tinted like pen ink so it belongs on
  the page: greyscale, then coloured with `--pen` (for example a
  `mix-blend-mode` or `filter` treatment over a `--paper` base). It must
  read in light and dark mode. The rose fades out while the screenshot
  shows. On touch devices (no hover) the screenshot shows as a small inset
  thumbnail in the plate's top-right corner instead.
- Reduced motion: no fade, an instant swap.
- Alt text: "Screenshot of <title>". Images are lazy-loaded, use
  `next/image`, and must not slow Lighthouse below its budget.
- Print: show the screenshot instead of the rose where there is one.

## Amendment 2: pinned sideways scroll (Dimitar, December 4, 2026)

Dimitar: the wheel moves the strip sideways, but a fast scroll reaches its
end and carries straight on down the page, so a visitor can fly past the
projects. He wants scrolling there to move the plates left and right only.

- On screens with a fine pointer and at least `md` width, the strip is
  **pinned**: when the strip block (header, ruler, strip, buttons) reaches
  the top area of the window it stays in place (`position: sticky` inside
  a taller wrapper), and further vertical scrolling moves the plates
  sideways, from the newest to the oldest. When the last plate is in view
  the pin releases and the page continues down. Scrolling up does the
  reverse. The wrapper's height is the strip's overflow width plus one
  window height, so the whole row has to pass before the page moves on;
  a fast scroll goes through the plates, not past them.
- The page's own scroll drives it (scroll-linked, no wheel hijacking), so
  keyboard page scrolling, the scrollbar, touchpads and "Skip to content"
  keep working. Remove the old wheel handler in this mode.
- The ruler window and "n / 8" counter follow as before. The Earlier/Later
  buttons scroll the page to the matching position. Clicking a plate still
  goes to its statement.
- Phones and touch screens (coarse pointer) and narrow screens: no
  pinning; the strip stays a normal swipeable row, as now.
- Reduced motion: keep the pinning (it follows the user's own scroll, it is
  not an animation); smooth scrolling of the buttons becomes instant.
- Without JavaScript: no pinning; the plain sideways row.
- Print: as before (grid, no pin).

## Amendment 3: the wheel scrolls the page, not the strip (Dimitar, December 4, 2026)

Amendment 2 misread him and is dropped (reverted). What he wants: scrolling
down always scrolls the page down, even over the strip. The strip moves
only sideways: a sideways scroll (touchpad, Shift + wheel), a drag, a
swipe, the arrow keys or the buttons. The wheel handler that turned
vertical scrolling into sideways movement is removed. No pinning.
