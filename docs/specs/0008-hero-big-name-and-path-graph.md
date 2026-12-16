# 0008. The first screen: a big name, then the path as a graph

- **Status:** approved by Dimitar (December 9, 2026), from the clickable
  mockups. Round 1: "I like the first one with the name, but the circles
  idea is not it". Round 2: "I love the graph idea, we definitely doing
  that one", then "continue with the graph idea".
- **Pages:** `/` (the hero, `#top`), `/system`, `docs/DESIGN_SYSTEM.md`.
- **Mockups** (served at http://localhost:3210/ while the mockup server
  runs; the code is a sketch, rewrite it properly):
  - `C:\Users\Lenovo\AppData\Local\Temp\claude\s\736069203904\scratchpad\mock\hero-ideas.html`,
    view 1: the big name and how it appears (only the name part; not the
    circles figure under it).
  - `C:\Users\Lenovo\AppData\Local\Temp\claude\s\736069203904\scratchpad\mock\hero-ideas2.html`,
    view "4. Your path as a graph": the name, then the graph.
- **References:** `docs/inspiration/aiivanov-typographic-hero.md` (the
  Apple-like feel Dimitar loves: huge confident type, one big figure,
  scroll-driven).

## Goal

The first screen should be striking in the first five seconds and say who
Dimitar is at a glance. His name, set huge across the full width, rises
into place; under it, one big figure: his path from the first line of code
to a degree, drawn as a graph that draws itself as you scroll.

## Design

### 1. The name

- `profile.name` as the page's only `h1`, STIX Two Text, weight 500, sized
  so the name fills the content column's width exactly (container query
  units or a measured fit; it must not overflow or wrap at any width, and
  must be correct before fonts load and after). Slight negative tracking.
- It sits on a 1.5px `--margin` rule (like the notebook's red line, but
  horizontal), with a small gap.
- On load, the letters rise from below the rule into place (each clipped by
  the line, staggered about 35 ms, about 0.7 s each, transform only). The
  name is in the HTML and readable without JavaScript and before the
  animation; with reduced motion it is simply there.
- The graph paper behind the hero fades in from the top down, once (mask,
  about 0.8 s). None with reduced motion.

### 2. Under the name

- One row: the tagline (`profile.tagline`) in italics, `--graphite`, about
  28 px, on the left; "View projects" and "CV" on the right (today's
  buttons, unchanged). On phones they stack.
- Remove the Fourier drawing, its canvas, "Skip animation" and "How is
  this drawn?" from the hero. Keep `src/lib/heroPath.ts`,
  `src/data/drawing.ts` and `/draw`: the link preview and touch icon use
  them. Delete hero-only code that becomes unused.

### 3. Figure 0: the path as a graph

A big SVG figure under the name row, the full content width.

- **Axes:** a horizontal time axis from 2021 to 2028 with a tick and label
  each January (`--graphite`), no vertical axis. The curve rises from
  bottom left to top right (a smooth S-curve, as in the mockup); its height
  has no units, it only shows growth.
- **Events** (dots on the curve with a two-line label, alternating above
  and below so none overlap; from `profile.ts` / `projects.ts` /
  `docs/FACTS.md`, not hard-coded text where data exists):
  1. SoftUni: "from 2021, alongside high school" (place it in 2021; the
     month is not known, so the label says only 2021)
  2. SoftUni diploma: "April 2024"
  3. Fontys, Bachelor of ICT: "September 2024"
  4. Eventflow: "semester 2"
  5. CareerPath: "semester 3, Full-Stack"
  6. Machine Learning: "semester 4: Runway, Dropout Predictor"
  7. Internship: "Keenfinity Group"
  8. SoftUni, 2nd diploma: "October 2026"
  9. Graduation: "expected June 2028"
  Project and semester names come from the data. Project events link to
  their project page (`/proofs/<slug>`); the others are plain text.
- **Now:** a `--margin` dot on the curve at today's date, with the
  hand-lettered (Caveat) "now". Worked out when the page is built, like the
  golden spiral (`decimalYear`). The curve is solid up to now and dashed
  after it; future events (graduation) have open dots.
- **Scroll-driven (from `md` up, with motion):** the figure is pinned
  (`position: sticky`) while you scroll through a tall wrapper (about
  2.4 screens). As you scroll, the curve draws from 2021 towards now
  (stroke-dashoffset), each event fades in when the line reaches it, then
  the "now" dot, then the dashed future and graduation. A small hand note
  "scroll ↓" in `--margin` until the drawing starts. Use CSS scroll-driven
  animations if they are clean enough, or a light scroll listener with
  `requestAnimationFrame` (no new library; GSAP is installed but not
  needed). Transform, opacity and dash offset only.
- **Phones, reduced motion, no JavaScript, print:** no pinning and no
  scroll link: the graph is shown complete (it may draw once as it comes
  into view, with motion). On phones the graph keeps its shape scaled to
  the width and the labels become numbers on the dots with a short
  numbered list under the figure (or another readable layout; say which);
  no sideways scroll.
- **Caption:** "Figure 0. From the first line of code to a degree. Solid =
  done, dashed = still to come."
- **Accessibility:** the SVG has a title and description; the events are
  also an ordered list for screen readers (visually hidden on screens where
  the labels show). Links are focusable with a visible focus ring.

### 4. After the figure

The front matter strip (Now / Studying / Contact, `FrontMatter`)
follows the figure, unchanged, then §1 as today.

## States

- **Laptop (1280px) / wide (1440px+):** as the mockup; the name fills the
  column; the pinned graph fits the screen height (scale it down to fit
  shorter windows, e.g. 1280 × 720).
- **Phone (375px):** the name still on one line, filling the width; tagline
  and buttons stacked; the graph as described in §3; no sideways scroll.
- **Light and dark:** tokens only.
- **Reduced motion / no JavaScript / print:** as above; nothing waits.
- **Performance:** no new libraries; the hero's text is the LCP element and
  must not wait for animation; Lighthouse budgets must pass (they should
  improve without the canvas).

## Text

New: the caption; the event labels listed in §3 ("from 2021, alongside
high school", "April 2024", "September 2024", "semester 2", "semester 3,
Full-Stack", "semester 4: Runway, Dropout Predictor", "Keenfinity Group",
"October 2026", "expected June 2028"); "now"; "scroll ↓". Every fact is in
`docs/FACTS.md`; check each one there.

## Acceptance criteria

1. The name fills the column width on one line at 375, 1024, 1280 and
   1440 px, rises into place, and is the page's only `h1`.
2. The Fourier drawing is gone from the hero; the link preview and touch
   icon still build.
3. The graph shows the nine events with correct facts; "now" follows the
   build date; solid before, dashed after.
4. From `md` up with motion, the graph is pinned and draws with scroll;
   otherwise it is complete at once. No sideways scroll anywhere.
5. Light, dark, phone, reduced motion, no-JS and print as above; axe
   passes.
6. `npm run check` and `npm run lighthouse` pass; tests cover: one `h1`
   that fits its width, the nine events and their links, the "now" dot,
   the static graph with reduced motion, no sideways scroll at 375 px;
   win32 baselines updated on purpose.
7. `docs/DESIGN_SYSTEM.md` has the big name and the path graph, with
   examples on `/system`.

## Change (December 9, 2026, after the build)

Dimitar: "move the buttons … below the graph … so the name is in the
center and it is cleaner". The first screen now holds only the name and
the tagline, centred vertically, with equal space left and right. "View
projects" and "CV", then the front matter, come after Figure 0.

## Change (December 9, 2026): after the figure

From the mockup `after-graph2.html` (buttons B, links C), Dimitar: "I
think I like this one the most". After Figure 0: "See the projects ↓" and
"Open my CV ↗" as big words with a red pen line that draws under on hover,
then the front matter as the figure's key (red dot Now, open dot Next, pen
Contact), with the contact links numbered [1] [2] [3].
