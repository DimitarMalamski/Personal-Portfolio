# 0007. §4 References: rows with drawn icons, and a paper plane

- **Status:** approved by Dimitar (December 8, 2026), from the clickable
  mockups ("I love this one", then "yes, build it").
- **Pages:** `/` (§4), `/system`, `docs/DESIGN_SYSTEM.md`.
- **Mockups** (served at http://localhost:3210/ while the mockup server
  runs):
  - `C:\Users\Lenovo\AppData\Local\Temp\claude\s\736069203904\scratchpad\mock\references-style.html`,
    view "B. Big rows, drawn icons" (the rows, the copy icon, the plane on
    the right).
  - `C:\Users\Lenovo\AppData\Local\Temp\claude\s\736069203904\scratchpad\mock\references.html`,
    view "4. Paper plane" (the plane's flight).
  The layout and behaviour are what was approved; the code is a sketch,
  rewrite it properly.

## Goal

§4 reads like plain text and its right side is empty. The references
become four clear rows, each a link with a small hand-drawn icon, and the
right side holds a large paper plane drawn in pen: click it and it flies
off, then your email app opens.

## Design

### 1. Layout

- The exercise statement stays as it is ("Show that we should talk.
  *Hint:* [3] is the quickest.").
- From `lg` up: two columns. Left: the statement, the rows and "Cite this
  page" (about 46rem at most). Right: the plane, roughly level with the
  rows. Below `lg`: one column; the plane comes after the rows, smaller
  (or hidden below `sm` if it does not fit well; your choice, say which).
- Remove the small paper-plane `MarginDoodle` ("say hi") in the left
  margin and the "the fastest way" `MarginNote`: the big plane and the
  row's own subtitle replace them.

### 2. The rows

One row per entry in `references` (`profile.ts`), in order, between
`--rule` hairlines (one above the first, one under each):

- Columns: the number "[1]" in `--graphite`; a line icon (about 28 px,
  `--pen`, 1.6 stroke, round caps); the title in italics at about 21 px
  (`ref.title`); under it a 15px `--graphite` line "GitHub ·
  github.com/DimitarMalamski"; at the far right a `--pen` "→".
- Email's subtitle reads "the fastest way · mitemalamata@gmail.com"
  (instead of "Email · …"), and its title is a little larger (about 24 px),
  as in the mockup.
- Icons are our own simple line drawings, **not brand logos**: code
  brackets `</>` (GitHub), a person (LinkedIn), an envelope (Email), a page
  with lines (CV). Hidden from screen readers.
- The whole row is the link (`ref.href`), but no interactive element may
  sit inside another: use a stretched link (the title's `<a>` with an
  `::after` covering the row) so the copy button can sit above it.
- Hover and keyboard focus: a hand-drawn `--pen` underline draws itself
  under the title and subtitle (a slightly wavy path, stroke-dashoffset,
  about 0.6 s), the icon turns `--margin`, the arrow nudges 6 px right.
  Focus ring visible. With reduced motion the underline appears at once
  and the arrow does not move.
- **Copy (Email row only):** replaces the boxed "Copy address" button. A
  small copy icon (two overlapping rounded rectangles, line drawing, 20 px)
  and the word "copy" in Caveat, `--graphite`, next to the arrow; `--pen`
  on hover. Clicking copies the address and shows "copied!" in `--margin`
  for about 1.8 s, then goes back. Accessible name "Copy the address"; the
  change is announced (`aria-live="polite"`). Reuse or adapt
  `CopyButton`; keep it working as before for "Cite this page".
- "Writing something about this site? Cite this page (BibTeX)" stays
  under the rows, unchanged.

### 3. The paper plane

- A large paper plane (about 380 × 210 at full size) drawn in `--pen`,
  2.4 stroke, with a dashed `--graphite` loop trailing from its tail, as
  in the mockup. It draws itself (`ink-draw`) when §4 scrolls into view,
  once.
- Under its wing, the hand-lettered (Caveat, `--pen`) "click to send it ↑".
- It is a link to the email (`mailto:` from `references`), accessible name
  "Send me an email". Click (or Enter): the plane flies up and to the
  right, shrinking and fading (transform and opacity, about 1.1 s), the
  hand note "off it goes · opening your email…" appears in `--margin`,
  then the `mailto:` opens. A few seconds later the plane is back in
  place (so it can be sent again).
- Reduced motion: no flight, the link opens at once. Without JavaScript:
  a plain link, drawn in full.
- Hidden in print.

## States

- **Laptop (1280px) / wide (1440px+):** as the mockup.
- **Phone (375px):** rows in one column; the subtitle may wrap; the
  arrow and copy stay on the right; no sideways scroll. Plane as you
  decided in §1.
- **Light and dark:** tokens only.
- **Reduced motion:** no drawing animations, no flight, no nudge.
- **Without JavaScript:** rows and plane are plain links; copy is not
  shown (as `CopyButton` does today, or hidden).
- **Keyboard and screen reader:** each row one link with the title and
  where it goes in its name (for example "Projects and source code,
  GitHub"); copy is its own button; the plane is a link; one tab stop each.
- **Print:** the rows with their addresses written out (so the paper is
  useful), no plane, no arrows, no copy.

## Text

New: "the fastest way · mitemalamata@gmail.com" (moved from the margin
note), "copy", "copied!", "click to send it ↑", "off it goes · opening
your email…", "Send me an email". Everything else is existing text from
`profile.ts`.

## Acceptance criteria

1. §4 shows the four rows with icons on the left and the plane on the
   right from `lg` up; one column below; no sideways scroll at any width.
2. Each row is one link to the right place; hover/focus draws the
   underline; the Email row's copy copies the address and says "copied!".
3. The plane flies and then opens the email; reduced motion and no-JS
   open it directly.
4. The margin plane doodle and "the fastest way" margin note are gone.
5. Light, dark, phone, reduced motion, no-JS and print as above; axe
   passes.
6. `npm run check` passes; tests cover: four row links with the right
   hrefs, copy (clipboard or the "copied!" state), the plane link's href,
   no sideways scroll on `/` at 375 px; win32 baselines updated on
   purpose.
7. `docs/DESIGN_SYSTEM.md` has the reference rows and the paper plane
   (and the "→" / "↑" exceptions), with examples on `/system`.
