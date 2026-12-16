# 0006. §3 Open problems on a golden spiral

- **Status:** approved by Dimitar (December 8, 2026), from the clickable
  mockup ("golden spiral, build it").
- **Pages:** `/` (§3), `/system`, `DESIGN_SYSTEM.md`.
- **Mockup:** `C:\Users\Lenovo\AppData\Local\Temp\claude\s\736069203904\scratchpad\mock\famous-function.html`,
  the "Golden spiral" view (served at http://localhost:3210/famous-function.html
  while the mockup server runs). The layout, drawing and behaviour are what
  was approved; the code is a rough sketch, rewrite it properly.
- **Change (December 8, 2026, after the build):** Dimitar asked for the
  explanation to fill the empty space under the statements: the note is
  always shown there (under the figure on smaller screens), and the
  "what is this curve?" toggle is gone. §3 below is the original plan.

## Goal

§3's right side is empty. Fill it with a famous curve that tells the same
story as the text: the golden spiral, drawn on Fibonacci squares, one square
per Fontys semester. The degree is where the spiral reaches; the master's is
where it might go next. A curious visitor can ask "what is this curve?".

## Design

### 1. Layout

- §3 becomes two columns from `lg` up: the two statements (Problem 3.1,
  Conjecture 3.2, unchanged, with their status lines, margin note and
  doodle) on the left at today's measure; the figure on the right, top
  aligned with Problem 3.1. Use the section's width (`wide`, or a grid
  inside it), not a fixed px width; nothing scrolls sideways.
- Below `lg`: one column, the figure under the statements, scaled to the
  column width (SVG `viewBox`, `width: 100%`, a sensible max width).

### 2. The figure (a new component, e.g. `GoldenSpiral`)

An SVG, tokens only (`--pen`, `--ink`, `--graphite`, `--margin`, `--paper`,
`--rule`), readable in light and dark.

- **Squares:** 8 Fibonacci squares, sides 1, 1, 2, 3, 5, 8, 13, 21, placed
  as in the mockup (each new square on the next side, turning one way), one
  per semester, semester 1 the smallest. Thin `--pen` outlines.
  - Done semesters (1–4): a light `--pen` tint fill.
  - The current semester (5): `--pen` hatching (diagonal stripes).
  - Still to come (6–8): no fill.
  - Which semester is "current" comes from the date, not hard-coded: a
    semester is done when its end has passed, current when today falls in
    it (use `fontysSemesters` `from`/`to`; derive 1, 6, 7, 8 below).
    Render it on the server so there is no flash; it is fine that it only
    updates on each build.
- **Labels:** the semester number in the bottom-right corner of each square
  from side 2 up (squares 1 and 1 are too small; their numbers show in the
  tooltip). The biggest square also shows its name if it has one.
- **The spiral:** quarter-circle arcs through the squares in `--pen`,
  drawn with the existing `ink-draw` treatment when §3 scrolls into view
  (once). The part through done squares solid, through future squares a
  little lighter is fine but keep it one line.
- **"Now":** a small `--margin` dot on semester 5's arc (the middle of the
  current semester's arc), with a soft pulse. No pulse with reduced motion.
- **The end:** at the end of the arc of square 8, a dot and two lines of
  text inside square 8: "Bachelor of ICT" (`--ink`) and "June 2028 ·
  Problem 3.1" (`--graphite`).
- **The master's:** the next quarter turn continues past the end as a
  dashed `--margin` line, with the hand-lettered (Caveat) label "master's?
  · Conjecture 3.2". It is a plan, not certain, so it stays dashed.
- **Formula:** `r = φ^(2θ/π)` in italic `--pen`, small, in an empty corner
  (where it overlaps nothing, as in the mockup).
- **Tooltips:** pointing at a square, or focusing it with the keyboard,
  shows "Semester n: Name", its dates, and its projects (project titles;
  "still to come" for future semesters; "· now" for the current one).
  Semesters without a name or dates in the data show only "Semester n"
  (semester 1 shows "from Sep 2024"). Each square is focusable
  (`tabindex="0"`, an accessible name with the same text). Tooltips are
  an enhancement; the figure must make sense without them.
- **Caption:** "Figure n. One square per semester, smallest first. Filled =
  done, striped = now, empty = still to come." where n is the next figure
  number on the home page after §2's.

### 3. "what is this curve?"

Under the caption, a small `--pen` text button "what is this curve? →".
Clicking it opens a short note beneath it and the button becomes
"close ×". Build it on `<details>`/`<summary>` so it works without
JavaScript and with the keyboard. The note:

> **The golden spiral.** Each square is as big as the two before it
> together: 1, 1, 2, 3, 5, 8, 13, 21, the *Fibonacci numbers*. Divide one
> by the one before and you get closer and closer to the **golden ratio**,
> φ = (1 + √5) / 2 ≈ 1.618. The spiral grows by φ every quarter turn.
> *Why here: every semester builds on the ones before it.*

(The last sentence in `--graphite`.) A short fade, none with reduced
motion.

### 4. Data

- Add semesters 1, 6, 7, 8 for the figure only, without names or dates
  that are not in `docs/FACTS.md`: semester 1 "from Sep 2024"; 6–8 just
  their numbers. Do **not** invent names or dates. Keep `fontysSemesters`
  (semesters with projects) as it is for §2 and the project pages; derive
  the full 1–8 list next to it.
- Eight semesters from September 2024 to June 2028 follows from the
  confirmed facts (Bachelor of ICT, since September 2024, graduation
  expected June 2028). If FACTS.md does not say a Fontys bachelor has 8
  semesters, add it under Fontys as **derived** from those two facts.

## States

- **Laptop (1280px) / wide (1440px+):** two columns as the mockup.
- **Phone (375px):** one column, the figure full width under the text;
  labels still legible (scale the text with the viewBox, minimum about
  11 px rendered; hide the formula if it does not fit).
- **Light and dark:** tokens only.
- **Reduced motion:** the spiral drawn at once, no pulse, no fade.
- **Without JavaScript:** the figure fully drawn; the note opens natively;
  no tooltips.
- **Keyboard and screen reader:** the SVG has `role="img"` with a short
  label or a `<title>`/`<desc>`, or each square is a focusable item with
  its text; the summary is a normal control; focus ring visible.
- **Print:** figure drawn, note open or hidden (your choice), no pulse.

## Text

New sentences: the caption, "what is this curve? →", "close ×", the note,
"Bachelor of ICT", "June 2028 · Problem 3.1", "master's? · Conjecture
3.2", "still to come", "now", "from Sep 2024". The golden-ratio facts are
mathematics, not facts about Dimitar. Everything else comes from
`profile.ts` and `FACTS.md`.

## Acceptance criteria

1. §3 shows the statements on the left and the spiral on the right from
   `lg` up; one column below; no sideways scroll at any width.
2. 8 squares, semester 1 smallest; done / current / future fills follow
   the date; "now" dot on semester 5; end label and dashed master's line
   as above.
3. Tooltips on hover and keyboard focus; "what is this curve?" opens and
   closes (mouse, keyboard, no JS).
4. No invented names or dates for semesters 1, 6, 7, 8.
5. Light, dark, phone, reduced motion and print as above.
6. `npm run check` passes; tests cover: the figure renders with 8 squares,
   the current semester is marked, the note opens and closes, no sideways
   scroll on `/` at 375 px; axe passes; win32 baselines updated on
   purpose.
7. `DESIGN_SYSTEM.md` §5 has the golden spiral figure with an example on
   `/system`.
