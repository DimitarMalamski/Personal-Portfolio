# Design system: "Drawn by math"

The rules for how the site looks and behaves. The concept and its history are
in [decision 0001](decisions/0001-drawn-by-math-notebook.md); this document is
the current, binding version.

**See it live:** the page `/system` ("Appendix N. Notation and conventions")
renders every token and component below with the real code. When this
document and that page disagree, fix the page.

## 1. Principles

1. **A math paper in a school notebook.** Light mode is notebook paper with
   ballpoint ink; dark mode is a classroom blackboard with chalk. Every
   element should feel like it belongs in one of those two places.
2. **One bold thing: the first screen.** The name, set huge across the
   column, and Figure 0 under it, the path from the first line of code to a
   degree (spec 0008), are the loudest elements. Everything else stays
   quiet.
3. **Every mark means something.** Section numbers, statement labels
   (Definition, Theorem, Lemma), Proof and ∎ come from the paper format; the
   red margin line is the notebook. Nothing is purely decorative except the
   margin doodles, which are explicitly the owner's hand.
4. **Content first, in 30–60 seconds.** Recruiters must see who Dimitar is and
   what he built without waiting for any animation.
5. **Plain words in full sentences.** See [CONTENT_STYLE.md](CONTENT_STYLE.md).

## 2. Design tokens

Defined once in `src/app/globals.css` as CSS variables, and exposed to
Tailwind as `bg-paper`, `text-ink`, `text-graphite`, `text-pen`,
`border-margin`, `border-rule` and so on. **Never hard-code a colour** in a
component; use a token. The only exceptions are the paper objects (§5.8),
which keep their real-world colours in both modes.

### Colour

| Token | Light: notebook | Dark: blackboard | Role |
|---|---|---|---|
| `--paper` | `#fbfbf8` | `#1f2725` | Page background |
| `--ink` | `#1a2238` | `#ecefe9` | Body text |
| `--graphite` | `#5d6472` | `#a9b3ad` | Secondary text, axes, struck-through text |
| `--pen` | `#2a4bb0` | `#8fb4ff` | The hero's path graph, links, margin notes, the data that matters |
| `--margin` | `#c73a3a` | `#ff8a80` | The margin line, focus rings, red-pen marks. Nothing else. |
| `--rule` | ink at 14% | chalk at 16% | Hairlines and borders |
| `--grid` | pen at 10% | chalk at 6% | Squared paper: only in the hero and the graph |
| `--chart-1` | `#c73a3a` | `#e0645c` | Chart reference series (dashed) |
| `--chart-2` | `#2a4bb0` | `#5f8ae6` | Chart main series (solid) |
| `--marker` | yellow at 50% | yellow at 28% | Highlighter strokes |

Contrast on `--paper` (WCAG AA needs 4.5): ink 15.2, graphite 5.7, pen 7.4,
margin 5.0 in light; 13.2, 7.1, 7.4, 6.7 in dark. A new text colour must
reach 4.5 in both modes. Charts pair the dashed red reference with the solid
blue main series, so colour is never the only difference.

The theme follows the system setting unless the visitor picks one with the
toggle (`data-theme` on `<html>`). Printing always uses the light colours on
white.

### Typography

| Role | Face | Use |
|---|---|---|
| Everything typeset | **STIX Two Text** (`--font-stix`) | Body, headings, labels, figures. Regular, italic, bold. |
| The owner's hand | **Caveat** (`--font-hand`) | Only margin notes, hand notes beside a figure or control ("click to send it ↑", "copy"), paper objects and short handwritten replies ("copied!"). Never for content that must be read. |

- No sans-serif and no monospace faces.
- **Scale** (Bringhurst's classical scale, px): 13 · 15 · **19 (body)** · 23 ·
  30 · 46 · 60. Use only these sizes. The one exception is the hero's name
  (`BigName`, §5.6), sized to fill its column.
- Body: 19px, line-height 1.6, at most **66 characters** per line.
- Labels use small caps (`.smallcaps`), never tracked-out ALL CAPS.
- Numbers: old-style figures in text; `.tabular` (lining, tabular) in charts
  and tables.

### Spacing, breakpoints and motion timing

- Spacing uses the Tailwind scale (multiples of 0.25rem). Statements are
  separated by space, not boxes.
- Breakpoints: phone (< 768px), tablet (≥ 768px), laptop (≥ 1024px), wide
  (≥ 1280px). The margin line and hanging labels appear from tablet up;
  margin notes and doodles only on wide-enough screens. From wide up the
  page column grows (§3).
- Durations: 200ms for state changes (hover, theme), 500–900ms for ink that
  draws itself. Easing is `ease` or the existing cubic-bezier for highlighter
  swipes. Nothing longer than 1s except the hero.

## 3. Layout

```
 hero = title page (a centred column below lg; from lg on, equal space
        left and right)
   D i m i t a r   M a l a m s k i      <- fills the column, on a red rule,
   ═══════════════════════════════════     centred on the first screen
   I build software where art meets math.
        ___----- - - -o                  <- Figure 0: the path as a graph,
   ___--   (events on the curve)            pinned and drawn with scroll
   2021  2022  …  2026  2027  2028
   See the projects ↓    Open my CV ↗    <- big words, red line on hover
   ───────────────────────────────────────
   ● Now        ○ Next         ✎ Contact [1] [2] [3]   <- the figure's key

 body = notebook page (left-aligned, one column)
  §1 │ Definition 1.1, Remarks 1.2–1.3   [ right now note ] [ Notation 1.4 tools ]
     │ (the story on the left; a sidebar on the right that stays in view;
     │  the note and tools side by side from 2xl, under the story below lg)
  §2 │ Theorems   [ Figure: plate strip, edge to edge ]   Theorem 2.1 ... ∎
  §3 │ Open problems          [ Figure 2: golden spiral ]
  §4 │ Exercise 4.1, [1]–[4] as rows      [ paper plane ]
     ^ red margin line; section numbers and labels hang in the margin
```

- The page is a single column (`NotebookColumn`). Section numbers and
  statement labels hang in the left margin, left of the red line.
- From `lg` (1024px) the page uses the whole window (spec 0004): a 32px
  gutter, a 104px margin column (section numbers, statement labels in
  15px, margin doodles scaled to fit), a 24px gap, the red line, another
  24px gap, then the content up to the right gutter. The hero, front
  matter and navigation follow the same edges. **Reading text keeps its
  38rem measure**; the extra width goes to full-bleed figures (the plate
  strip), margin notes in the right-hand space and the front matter row.
  Below `lg` the column is centred, as before.
- A full-bleed figure (`.bleed`, inside a section marked `bleed`, which
  makes it a size container) runs from window edge to window edge, with
  its content (`.bleed-pad`) starting at the text column's left edge.
- Wide figures (`.wide-figure`) are centred on the page and may cross the
  margin line.
- §3 is two columns from `lg` (spec 0006): the statements on the left
  (up to 32rem, so the figure has room at 1280px), the golden spiral on
  the right (at most 36rem), top-aligned. Below `lg`, one column with the
  figure under the text.
- §4 is two columns from `lg` (spec 0007): the exercise, the reference
  rows and "Cite this page" on the left (up to 46rem), the paper plane on
  the right (up to 18rem, 24rem from `xl`), level with the rows. Below
  `lg`, one column with the plane after the rows. The section clips
  sideways (`overflow-x: clip`), so the plane can fly off the page.
- Every project, lemmas included, has its own appendix page at
  `/proofs/<slug>` with the full proof. §2 shows only the plate strip;
  each plate opens its project page.
- **No cards, boxes or shadows** (except the paper objects). Figures get a
  caption underneath: "Figure 2. …".

## 4. Content model

Content lives in data files, never inside components:

| File | Holds |
|---|---|
| `src/data/profile.ts` | Name, tagline, "Now" note, axioms, Fontys semesters, open problems, skills, personal side, references |
| `src/data/projects.ts` | Every project: theorem line, proof, summary, links, chart, where it came from |
| `src/data/path.ts` | Figure 0's events (the path graph in the hero), built from the other data files where they hold the fact |
| `src/data/drawing.ts` | Dimitar's drawing (recorded on `/draw`, dev only), now only for the link-preview image |

Adding a project means adding an entry to `projects.ts`; the home page,
graph, proof page, sitemap and numbering follow automatically. Every fact
must come from [FACTS.md](FACTS.md).

## 5. Components

Use these building blocks. A new section combines existing components; a new
component is only added when nothing here fits, and then it is documented
here in the same branch.

### 5.1 Paper structure (`components/Paper.tsx`)

| Component | Use |
|---|---|
| `NotebookColumn` | The page column with the red margin line. Every body section sits in one. Its sizes are CSS variables on `.notebook` (globals.css), which `.bleed` reads. |
| `PaperSection` | A numbered section (§1–§4) with its title hanging in the margin. `bleed` makes it the size container for a full-bleed figure. |
| `StatementLabel` | "Definition 1.1.", "Theorem 2.3." in small caps, hanging in the margin on large screens. |
| `Statement` | A labelled statement: label + body. In §3 each problem or conjecture is followed by a one-line status: "Status" in small caps, then 15px `--graphite` text, upright. |
| `Qed` | The ∎ that ends a proof or the page. |

### 5.2 Proofs (`components/Proof.tsx`)

`ProjectCover` and `ProofSteps` (a project page's cover and its proof as
steps, below), `ProjectLinks` (GitHub/live links),
`CameFrom` ("From Axiom A.3 (Fontys ICT).") and `LeadsTo` ("Leads to …", or "Counts toward Problem 3.1 (graduation)." for an open problem), cross-references like a paper citing a lemma,
`proofHref` (where a project's write-up lives).

**The project page** (`/proofs/<slug>`, spec 0005) reads in this order:
the cover, the rest of the title block (the statement label in the
margin, the meta line, `CameFrom`, `LeadsTo`), the proof as steps, the
links, then "← Previous project" / "Next project →".

- `ProjectCover` (`components/ProjectCover.tsx`): the cover, like the first
  page of a chapter. About one window tall (`min-height: 100svh`, the
  navbar included; 80svh on phones), content centred. "← All projects" at
  the top left, on the content's left edge. The project's rose
  (`rosePath(slug)`, as on its plate) in `--pen`, 320px (220px on phones),
  draws itself (900ms); as it nears its end (650ms) the statement label
  (19px `--graphite`), the title (the page's **only h1**, 46px, 60px from
  `lg`) and the theorem (23px italic `--graphite`) fade in (500ms). At the
  bottom "scroll to read ↓" (15px `--graphite`, a link to `#proof`) bobs
  gently. The motion is CSS only and runs only while `html[data-motion]`
  is set (by the boot script, when there is no reduced-motion preference),
  so without JavaScript or with reduced motion everything simply shows.
  The title and theorem are always in the HTML. In print only the label,
  title and theorem remain. `example` (on `/system`) makes it as tall as
  its content and the title a plain paragraph.
- `ProofSteps` (`components/ProofSteps.tsx`): a proof as numbered steps,
  one per proof line in `projects.ts`. "Proof." (italic) hangs in the
  margin from `lg`. A 1px `--pen` hairline joins numbered circles (40px,
  32px on phones; 1.5px `--pen` outline on `--paper`, 15px lining figures).
  The step text is body size, at most 40rem. A step with evidence (its
  figures, by `step` in `builds.ts` and the chart's `step` in
  `projects.ts`) is a native `<details>`: its summary is the text plus a
  15px `--pen` toggle, "show the evidence ↓" / "hide ↑"; open, the circle
  fills with `--pen` and its number turns `--paper`, and the figures fade
  and slide in (300ms, transform and opacity; none with reduced motion)
  below the text, to the right gutter (on phones from the column's left
  edge). A step without evidence is plain text. **The first step with
  evidence is open at load**; images in closed steps load lazily. Within
  a step the figures come in this order: screenshots, diagram, pipeline,
  chart, extra figure; figure numbers run in reading order, closed steps
  included, and each figure has the id `figure-<n>`, so a link to it (or
  find-in-page) opens its step. After the steps: "Built with …" (15px
  `--graphite`), then a line with "open all steps" / "close all steps"
  (15px `--pen`, `ProofStepsControl`, only with JavaScript and only when
  more than one step has evidence) and the ∎ at its end. A hand note on
  wide screens beside the first open step: "click a step / to see its
  evidence". The summary's name is "Step n: <text>"; its state is the
  native `<details>` state. In print every step is open, without toggles
  or hand notes.

Each cross-reference is a `CitePreview` (`components/CitePreview.tsx`): on
hover or keyboard focus it shows the cited statement on a small paper slip
under the link, like flipping back in a paper. The slip holds the label
("Axiom A.3 (Fontys ICT)") in 13px small caps `--graphite`, the statement
in 15px `--ink` (italic for a theorem or conjecture) and, for an open
problem, its status in 13px `--graphite`. It is `--paper` with a 1px
`--graphite` pencil hairline and no shadow, the one floating paper slip on
the site.
It closes on Escape, when focus leaves and when the pointer leaves (the
pointer may rest on the slip). The slip is always in the page, hidden, and
describes the link, so screen readers get the cited text. Without
JavaScript, or on touch, it is a plain link; it never prints. Use it only
for statement-to-statement references, not ordinary links.

### 5.3 Hand marks (`components/Marked.tsx`)

Written inline in content strings:

| Syntax | Mark | Use for |
|---|---|---|
| `==text==` | Yellow highlighter | The key number or result of a statement |
| `((text))` | Red pen circle | One standout figure per section at most |
| `~~text~~` | Red strike-through | Something replaced by something better |
| `__text__` | Wavy blue underline | A phrase to stress in a summary |

At most one or two marks per statement. Marks are emphasis, not decoration.

### 5.4 Margin (`components/MarginNote.tsx`, `components/MarginDoodle.tsx`)

- `MarginNote`: a handwritten note with a hand-drawn arrow (pointing left,
  down-left or up-left) in the **right** margin. Decorative, hidden from screen readers, wide screens only.
  In §3 the right margin holds the golden spiral, so the conjecture's
  note ("the plan!") sits under the conjecture, pointing up at it.
- `MarginDoodle`: a pen doodle in the **left** margin under the labels (the
  art ∩ math Venn in §1, the curve heading to TU Delft in §3). Same rules.

### 5.5 Figures

| Component | Use |
|---|---|
| `PlateStrip` | §2's Figure 1: one plate per project, **newest first**, in a strip that runs edge to edge (`.bleed`) with its first plate on the text column's left edge. Above each plate a 13px `--graphite` line: "Theorem 2.1" left, the period right. The plate is `--paper` with a `--rule` hairline, 400 × 300px from tablets up (80% of the screen × 240px on phones); the project's rose in `--pen` fills its upper part, and at the bottom left sit the title (23px), the theorem (15px italic `--graphite`) and its origin in CameFrom's words (13px `--graphite`, plain text because the plate is a link). The rose draws itself the first time the plate is seen (InkReveal); on hover or focus the plate rises 6px and its hairline turns `--pen` (only transform and colour, 200ms; no rise with reduced motion). A project with a screenshot (`shot` in the project data, 960 × 720 WebP in `public/plates/`) shows it drawn in pen: greyscale, its darks turned `--pen` and its lights `--paper` (blend modes over a `--pen` base, swapped per mode by `--shot-filter`, `--shot-blend` and `--shot-veil`; `shotDark` inverts a light-on-dark screenshot first so its text becomes ink). With a mouse it fades in (250ms, instant with reduced motion) over the drawing area on hover or focus, fading out above the title block, and the rose fades out; on touch screens it is a 5rem inset with a `--rule` hairline in the top right corner, next to the rose; in print it replaces the rose. `next/image`, lazy, alt "Screenshot of <title>". Each plate links to its project page `/proofs/<slug>` (`linkPrefix`; `/system` links its example plates to anchors) and is named by its title and number. Above the strip: "Plates 1–8, newest first" and an "n / 8" counter (the first plate in view), then a ruler: small `--graphite` ticks, a longer tick and the year where each start year begins, and a `--margin` window over the part in view. The strip sits in a `ScrollFrame` (`newestFirst`): a focusable region "Projects, newest first", arrow keys, edge fades and the buttons. The mouse wheel always scrolls the page down, never the strip; the strip moves with a sideways scroll (touchpad, Shift + wheel), a mouse drag (a drag is not a click), a touch swipe, the arrow keys or the buttons; snap to plate starts is proximity, off while dragging. The pointer is a crosshair; no scrollbar. A hand note "drag it sideways, / or pick a plate" sits in the right-hand space on wide screens. Without JavaScript it is a plain row of links (caption without "or use the buttons"); in print a grid, two per row, no ruler. |
| `LemmaGraph` + `GraphHighlight` | Formerly §2's figure (now only on `/system`, as `ResultGraph`), in time order and drawn to scale: one month is 30 units, so results months apart sit months apart. A quiet gap of more than 18 months is shortened (six months after the last result, a break `//` on the axis, then from January of the next result's year). The figure is wider than the page, so on wide screens it scrolls sideways in a `ScrollFrame` that opens at the newest end; in print it shrinks to the page. Year labels sit on each January, and it ends with the open problems of §3. An arrow from A to B means A leads to B (a school leads to its projects; no project leads to another). Dashed means not happened yet. Under the years, a thin `--graphite` curly brace groups the projects of each Fontys semester: it runs on the time axis from the semester's first month to its last, and a brace that would meet its neighbour drops one row lower. Its label has three 13px lines: "Semester 3", "Full-Stack", "Sep 2025 – Feb 2026". Braces are hidden from screen readers; each node's label names its group instead. When three or more arrows leave one box (Fontys), they share a trunk: down into the gap below the box, along it, then a branch up or down just before each result, so none cross. A target just past a box, above or below it, is reached by a quarter-curve from its top or bottom edge. Hover or focus a node to light up what led to it. It works both ways with §2: hovering or focusing a project statement (`data-statement`, linked through `GraphHighlight`'s `scope`) lights its node and what led to it, and lighting a node marks its statement; meanwhile the other statements step back to `--graphite` (AA in both modes) and their hand marks fade to 40% (only the strokes, never the words). If the lit node is outside the scroll frame, the frame does not move; the "Earlier" or "Later" button that would show it turns `--pen` instead. Only colour changes, at once. Phones get the same nodes as a list in time order, with the arrows as arcs on the left and each group (a semester, or "Volunteer work") as a small heading above its first project. The drawing itself is `ResultGraph` (same file), which `/system` shows with example nodes. |
| `ScrollFrame` | The frame around a figure wider than the page (the graph, the plate strip). A named, focusable region ("Figure 1, scrolls sideways"), so arrow keys scroll it. With JavaScript it opens at the newest (right) end (with `newestFirst`, the newest end is on the left: it opens there and the buttons read "Latest", "Later" | "Earlier", "Earliest"); a 3rem fade from `--paper` to transparent sits at each edge where more is hidden that way, and only there; under it, four 15px text buttons in sentence case, "Earliest", "Earlier", "Later", "Latest" (`--graphite` with a `--rule` underline; no underline when already at that end; `--pen` while a lit result is hidden that way). The buttons scroll smoothly, or jump with reduced motion, and the fades do not animate then. Without JavaScript it starts at the left with a fade on the right, and the buttons are hidden. Hidden in print. |
| `GoldenSpiral` | §3's Figure 2 (spec 0006): the golden spiral on eight Fibonacci squares (sides 1, 1, 2, 3, 5, 8, 13, 21, turning clockwise), one per Fontys semester, smallest first (`fontysTerms` in `profile.ts`: semesters 6–8 have no names or dates yet, so they get none). Squares are thin `--pen` outlines (55%): done ones tinted (`--pen` 10%), the current one hatched in `--pen`, the ones still to come empty. Done / now / still to come follows the dates (`termState`), worked out on the server when the page is built, so nothing flashes; a semester without dates stays "still to come". Each square from side 2 up has its number in its bottom-right corner (12 units, 14 in squares 6–8, `--graphite`, with a `--paper` halo, drawn over the spiral); the biggest also its name, if it has one. The spiral is one `--pen` line, 2 units, drawn once with `ink-draw` as §3 scrolls in. A `--margin` dot marks now, in the middle of the current semester's arc (between semesters, at the end of the last one done), with a soft ring that pulses (none with reduced motion or in print) and a hand-lettered "now". At the end of square 8's arc a `--pen` ring and two lines inside square 8 ("Bachelor of ICT" in `--ink`, "June 2028 · Problem 3.1" in `--graphite`); the next quarter turn goes on, dashed `--margin`, with the hand label "master's? · Conjecture 3.2". The formula r = φ^(2θ/π) in italic `--pen` in square 8's empty corner. Text is in the viewBox's units (about 420 wide), so it scales with the figure; a figure narrower than 420px (phones, laptops just past `lg`) gets larger units so nothing renders much under 11px. Each square is focusable and named ("Semester 5: Internship. Sep 2026 – Feb 2027. AI log diagnostics. Now."); pointing at it or focusing it shows the same on a paper slip (`--paper`, 1px `--graphite` hairline, like the cross-reference slip), kept inside the figure; Escape, blur or leaving closes it; the square's outline turns `--margin`. A short note on what the curve is (`GoldenSpiralNote`: the Fibonacci numbers and the golden ratio, with a `--pen` hairline on its left) is always shown: under the statements on wide screens, under the figure on smaller ones. Without JavaScript the figure and note are complete; no slips. In print, no pulse. |
| `RoseCurve` (`rosePath`) | Each project's fingerprint, a rose curve r = cos(k/d · θ) picked from a fixed set of eight clearly different roses by a hash of its slug; if an older project already has that rose, the next free one is used, so no two projects share a flower. Only on the graph, the plates and a project page's cover. |
| `BuildDiagram` | "How it is built" on a project page (data in `src/data/builds.ts`): an SVG of the project's parts. Its own parts are boxes with 1.5px `--pen` hairlines (a hexagon for a hexagonal domain), a team's parts `--graphite`, and things outside the project (a database, OpenAI, a visitor) dashed `--graphite`; arrows are open, hand-drawn `--graphite` heads meaning "uses"; a plain line means "part of"; optional rings in faint `--pen` (the layers of a hexagonal architecture) with 15px small-caps labels. Labels 19 units, notes 15 units in the viewBox (1000 wide). Pointing at or focusing a part lights it and its direct connections in `--margin` (the part gets a 7% `--margin` wash) and steps the rest back to 25% (only strokes and words; fills stay opaque), 200ms, instant with reduced motion. Lines and boxes draw themselves once when scrolled into view (InkReveal); dashed outlines fade in. Every part is focusable and named ("JPA adapters (3 repository adapters). Uses Domain, PostgreSQL."), and a hidden paragraph describes the whole figure. Below `lg` it keeps a 56rem width and scrolls sideways; in print it is static. A hand note on wide screens, beside its caption, pointing up at it: "point at a part / to see what it talks to". A `flow` diagram (CareerPath's CI pipeline: one row of stages, with `--pen` lines above them naming the branch each part runs on) reads its arrows as "then" ("Trivy (image scan). Then Docker images. After Integration tests."), and takes its own name (`label`) and caption. Every label comes from FACTS.md (facts read from code are listed there as sourced). |
| `InkShot` | A project screenshot drawn in pen ink with the plates' `--shot-*` treatment, at full content width (a lead screenshot) or four to a row (the gallery). On hover or keyboard focus it shows its real colours (250ms, instant with reduced motion). A click or tap opens it large in its real colours in a modal `<dialog>` (`.ink-shot-dialog`: `--paper` frame, dimmed backdrop, a "Close" button; Esc or any click closes it, and focus returns to the screenshot). The lead one carries a small hand tag "hover for colour, click to zoom" ("tap to zoom" on touch) that fades. Alt text "Screenshot of <page> in <project>". In print, real colours. A project without screenshots shows its rose, large, instead. |
| `ProofChart` | Line chart in a proof: dashed reference series vs solid main series, drawn at real pixel width so labels stay 12px on phones, with a plain-language takeaway underneath. |
| `PathGraph` | The hero's Figure 0 (spec 0008): the path from the first line of code to a degree. A time axis with a tick and a year each January (`--graphite`, 14 units), no vertical axis; one smooth S-curve in `--pen` rising from bottom left to top right (its height has no units, it only shows growth), solid (2.6) up to now and dashed (2) after it. A dot per event (`pathEvents` in `src/data/path.ts`, built from `profile.ts` and `projects.ts`), filled `--pen`, open (`--paper` fill) when still to come, with a `--rule` leader to a two-line label: the title (15 units, `--ink`) and a note (13 units, `--graphite`). Labels alternate above and below and are placed when the page is built (`lib/pathGraph.ts`) so none covers another label, a dot, a leader or the curve: centred if there is room, else starting or ending at the dot, else further out, else on the other side. A project's label is a link to its page (title in `--pen`, underlined), with a `--margin` ring round the label on keyboard focus; an event with several projects ends its note with their names, each a link (the usual focus ring). "now" is a `--margin` dot with the hand-lettered "now" (Caveat), worked out when the page is built (`decimalYear`, like the golden spiral). The figure is drawn at four widths so its text stays near its real size: a compact one for phones (numbers instead of labels, and the events as a numbered list under the figure, project names linked), and one each for tablets, laptops and wide screens (760, 960 and 1180 units; at most 85rem wide); only the one for the screen shows. From tablets up, with motion (`pinned`): the figure stays under the navbar (`position: sticky`) while the page scrolls through 2.4 screens, scaled to fit the window's height; `PathGraphPin` sets `--pg-p` (0–1) from the scroll, and the stylesheet draws the solid line (dash offset), shows each event as the line reaches it (opacity), then "now", then the dashed future and the events on it; a hand note "scroll ↓" in `--margin` shows until the drawing starts. Phones and figures that are not pinned draw once as they scroll in (InkReveal, 1.8s). Reduced motion, no JavaScript and print: complete at once, not pinned. Only dash offsets and opacity change. The SVG has a title and a description; tablets up, the events are also an ordered list for screen readers only. Caption: "Figure 0. From the first line of code to a degree. Solid = done, dashed = still to come." |
| `.graph-paper` | Squared paper (20px squares). Only behind the hero and the graph. |

### 5.6 Hero (`components/Hero.tsx`, spec 0008)

The first screen, like a book's title page set very large:

- **The name** (`BigName`, `components/BigName.tsx`): `profile.name`, the
  page's only `h1`, in STIX Two Text 500 with −0.02em tracking, sized so it
  fills the content column exactly on one line at every width: its size is
  the column's width in container units over `--name-k`, the name's width
  in em (measured for STIX Two Text; `NameFit` corrects it once the page
  runs, for whichever font is showing). It sits on a 1.5px `--margin` rule
  with a small gap. With `html[data-motion]` its letters rise from below
  the rule, clipped by it (700ms each, 35ms apart, transform only). The
  letters are hidden from screen readers; the name is read once, as text.
  It suits text without descenders (the rule would cross them). The one
  exception to the type scale. `as="p"` and `k` make an example on
  `/system`.
- **Under the name**, the tagline (`profile.tagline`) in italics,
  `--graphite`, 30px (23px on phones). The name and the tagline alone fill
  the first screen, centred.
- **Figure 0**, the path graph (`PathGraph`, §5.5), the full column wide.
- **The two ways on** (`HeroLink` in `Hero.tsx`, `.hero-link`): "See the
  projects ↓" and "Open my CV ↗" as big words (36px, 30px on phones), no
  boxes, the arrow in `--margin`, a quiet italic note under each (§2
  Theorems, PDF). On hover or focus a red pen line draws under them
  (500ms; at once with reduced motion). They do not print.
- **The front matter** (`components/FrontMatter.tsx`), set as the key of
  Figure 0: a hairline `--rule`, then three labelled fields, each with its
  mark from the graph: the red dot for Now, the open dot for Next, a pen
  for Contact (`frontMatter` in `profile.ts`; Contact reuses the email,
  LinkedIn and GitHub entries of §4). Labels are 15px small caps in
  `--graphite`, text `--ink`. Contact links are numbered like a paper's
  references, [1] [2] [3] in `--pen`, the links in ink with a thin `--pen`
  line that draws under on hover (`.fm-link`). Three columns from `sm` up,
  one under another on phones. It prints.

The squared paper (`.graph-paper`) lies behind the whole hero and fades out
towards its end; with `html[data-motion]` it first appears from the top
down, once (a mask, 800ms). Below `lg` the hero is a centred column up to
50rem; from `lg` it runs from the content's left edge to the right gutter,
like the sections. The old Fourier drawing is no longer on the page;
`lib/heroPath.ts` and `data/drawing.ts` still make the link-preview image.

### 5.7 Interface pieces

`Navbar` (links to §1–§4, active-section marker), `ThemeToggle`,
`CopyButton` (answers with a handwritten "copied!", announced to screen
readers; `hand` makes it a 20px copy icon drawn in pen and the word
"copy" in Caveat, `--graphite`, `--pen` on hover, that itself turns into
"copied!" in `--margin` for 1.8s; its accessible name is `label`. The
`hand` one needs JavaScript, so without it it keeps its place but is not
shown), `Footer`, `InkReveal` (plays ink marks once as they scroll in).

**§4 References** (spec 0007):

- `ReferenceRows` (`components/ReferenceRows.tsx`): one row per entry in
  `references` (`profile.ts`), between `--rule` hairlines (one above the
  first, one under each). Columns: "[1]" in `--graphite`; a 28px line
  icon in `--pen` (1.6 stroke, round caps; our own drawings, never brand
  logos: code brackets, a person, an envelope, a page with lines; hidden
  from screen readers); the title in italics (19px, 23px for the entry
  with a `note`, the quickest way) with a 15px `--graphite` line under
  it, "GitHub · github.com/DimitarMalamski" (the `note`, "the fastest
  way", instead of the label); at the right a 23px `--pen` "→". The whole
  row is one link, a stretched link (the title's `::after` covers the
  row), named "<title>, <where it goes>" ("Projects and source code,
  GitHub"; for the email, the address); the Email row's `CopyButton`
  (`hand`, "Copy the address") sits above it, never inside it. Hover or
  keyboard focus: a slightly wavy `--pen` underline draws itself under
  the title and its line (600ms), the icon turns `--margin`, the arrow
  moves 6px right, and the focus ring goes round the whole row. With
  reduced motion the underline appears at once and the arrow stays. On
  phones the line under the title runs on under the arrow, so the address
  has room. In print: the rows with their addresses written out, no
  arrows, no copy.
- `PaperPlane` (`components/PaperPlane.tsx`): a large paper plane in
  `--pen` (2.4 stroke) with a dashed `--graphite` loop from its tail; it
  draws itself once as it scrolls in (`ink-draw`; the loop fades in).
  Under its wing the hand note "click to send it ↑" (Caveat, `--pen`). It
  is a link to the email, named "Send me an email". Click or Enter: it
  flies up and to the right, shrinking and fading (transform and opacity,
  1s), "off it goes · opening your email…" appears in `--margin`
  (announced), then the `mailto:` opens; 3.2s after the click it fades
  back in, ready to be sent again. With reduced motion (or a modifier
  key) the link simply opens; without JavaScript it is a plain link,
  drawn in full. Hidden in print.

### 5.8 Paper objects (CSS classes)

`.polaroid` + `.tape` (a taped photo with a handwritten caption) and
`.sticky-note`. They keep their real-world colours in dark mode, like real
paper on a blackboard. Use sparingly: one or two on the whole site.
The cross-reference slip (§5.2) is not one of them: it uses the theme's
`--paper` and a pencil hairline, with no shadow, because it is a page of
the paper itself.

### 5.9 Living style guide (`app/system/page.tsx`, `components/TokenSwatches.tsx`)

`/system` shows the whole system with the real components, written as an
appendix to the paper (Appendix N, parts N.1–N.9). It is public but
`noindex`, and is not linked from the navigation or the sitemap.

- `TokenSwatches` reads each colour token **live** from the stylesheet (never
  a copied value), shows it as hex, and computes the WCAG contrast of every
  text colour against `--paper`. Anything below 4.5 to 1 is flagged in red
  pen. It re-reads when the theme changes.
- Example text on the page is neutral; it states no facts about Dimitar.
- **When a token or component is added or changed, add or update its example
  on `/system` in the same branch.**

## 6. Motion

- **Content never waits for motion.** Everything is readable before, during
  and without any animation.
- Ink (marks, margin arrows, doodles) draws itself **once**, when it scrolls
  into view. Anything already on screen at load simply shows.
  The exceptions play at load, only with JavaScript and no reduced-motion
  preference: a project page's cover (§5.2), whose rose draws itself, then
  the title fades in, all within about 1.2s; and the hero (§5.6), whose
  name rises letter by letter (about 1.2s in all) while the squared paper
  appears from the top down (800ms). The name is in the page and readable
  before and without it.
- The hero's Figure 0 is drawn by the scroll (§5.5, from tablets up): the
  page scrolls normally and the figure stays in place while it draws, so
  scrolling back undraws it. It is never drawn by time alone there.
- The paper plane in §4 flies (1s) only when clicked, and never with
  reduced motion.
- The only repeating motion is the soft pulse around §3's "now" dot
  (`GoldenSpiral`): a ring that grows and fades every 2.4s. None with
  reduced motion or in print.
- **Reduced motion:** with `prefers-reduced-motion`, nothing animates and
  smooth scrolling is off. Use the `useReducedMotion` hook, which assumes
  reduced motion during server rendering.
- Without JavaScript, everything shows in its final state.
- No sound (tried and removed), no autoplaying media, no scroll-jacking.

## 7. Accessibility

- Text contrast at least 4.5:1 in both modes (§2).
- Focus ring: 2px `--margin` outline with 3px offset on every interactive
  element, including graph nodes.
- Everything works with a keyboard; graph nodes are focusable and highlight
  on focus like on hover.
- Decorative elements (margin notes, doodles, the "scroll ↓" note) are
  hidden from screen readers; content never lives only in them. Figure 0's
  events are also a list for screen readers.
- A skip-to-content link is the first focusable element.
- Charts have a text takeaway; colour is never the only signal.

## 8. Print

Printing (or "Save as PDF") gives a clean paper: light colours on white, no
navigation or animation controls, link addresses written out, no theorem
split across pages. New sections must keep this working.

## 9. Do not

| Don't | Because |
|---|---|
| Warm cream, generic serif + terracotta "portfolio" look | Generic; replaced by the notebook (see 0001) |
| A second typeface (sans, mono) for UI | STIX does everything; Caveat is only the hand |
| ALL CAPS labels | Use small caps |
| `A · B · C` meta strings or tech-tag lists | Write sentences (the role line on the link-preview image is the one kept exception) |
| `↓` `↗` arrows on links and buttons | Plain underlined links (the exceptions: the project page's "scroll to read ↓" and "show the evidence ↓" / "hide ↑", spec 0005; §4's reference rows end in "→" and the paper plane's note says "click to send it ↑", spec 0007) |
| Rounded cards, boxes, drop shadows | The page is paper; use space and labels |
| Rose curves or graph paper outside the graph, the plates, the project covers and the hero | Decoration loses meaning when repeated |
| Fourier dividers between sections | Tried; too repetitive |
| Lines over 66 characters | Hard to read |

## Review checklist

Run through this before any change is reviewed (and agents run it too):

- [ ] Every fact is in [FACTS.md](FACTS.md); text follows
      [CONTENT_STYLE.md](CONTENT_STYLE.md).
- [ ] Only tokens are used for colour; only scale sizes for type.
- [ ] Built from existing components, or the new component is documented in §5
      and shown on `/system`.
- [ ] `/system` shows no contrast below AA, in light and dark mode.
- [ ] Looks right on a phone (375px) and a laptop (1280px), in light and
      dark mode.
- [ ] With reduced motion on, nothing animates and nothing is hidden.
- [ ] Keyboard only: everything reachable, focus ring always visible.
- [ ] Print preview still gives a clean page.
- [ ] `npm run check` passes (lint, types, build, accessibility, pages and
      visual snapshots; see [CHECKS.md](CHECKS.md)).
