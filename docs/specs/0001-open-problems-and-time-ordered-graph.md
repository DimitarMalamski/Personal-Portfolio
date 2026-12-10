# 0001. Open problems, and the lemma graph in time order

- **Status:** approved (December 2026). Decisions: 1 (a) Keenfinity, 2 wording
  as written, 3 (a) the time-ordered list on phones
- **Pages:** home page: navbar, §2 (Figure 1, the lemma graph), §3 (was
  "Corollary", becomes "Open problems"); the proof page of any project that
  an open problem builds on ("Used in" line)
- **Inspiration:** [xkcd 657](../inspiration/xkcd-movie-narrative-charts.md),
  [Minard](../inspiration/minard-napoleon-map.md),
  [Wikipedia: unsolved problems](../inspiration/wikipedia-unsolved-problems.md),
  [Clay: Millennium Problems](../inspiration/clay-millennium-problems.md),
  [Tisser](../inspiration/tisser-agent-flow.md)
- **Fixes:** FACTS.md, "Known differences", items 4 and 5
- **Depends on:** the `content/facts-update` branch (CareerPath and SOFFT end
  Feb 2026, Nanko is volunteer work, Blooms & Bakes Boutique is a lemma).
  Build this spec on top of it.

## Goal

In one look, a recruiter sees Dimitar's path from 2019 on the left to his
latest work on the right, followed by what is still open (graduation, then
a possible master's), and §3 says plainly which of those is certain and
which is only a plan.

## Design

### 1. The lemma graph in time order (`LemmaGraph`, `GraphHighlight`)

Same component, same boxes, same rose curves, same hover and focus
behaviour. Three things change: where the boxes sit, a year axis under
them, and what "dashed" means.

**Horizontal position = order of start date.** Every box gets its own slot,
left to right in the order things started. Two results that started in the
same month share a slot (CareerPath and SOFFT, both Sep 2025). The open
problems come last: Problem 3.1 at its expected date, Conjecture 3.2 after it
(it has no date). Slots are evenly spaced: **order, not scale**. A linear time
scale was rejected: seven projects fall into 20 months and four starting
points into five years, so a true scale piles the boxes up on the right.

Each slot is 104 units apart (the boxes stay 168 × 52), so neighbouring
boxes overlap in x and must sit in different lanes. Lanes stay hand-placed,
as today. This placement was checked: no arrow crosses another arrow or
passes through a box, using 4 lanes (as today).

| Slot | Start (FACTS.md) | Node | Lane |
|---|---|---|---|
| 0 | 2019 | Axiom A.1, Math school | 0 |
| 1 | 2021 | Axiom A.2, SoftUni | 1 |
| 2 | Sep 2023 | Lemma, Blooms & Bakes | 2 |
| 3 | Sep 2024 | Axiom A.3, Fontys | 3 |
| 4 | Feb 2025 | Lemma, Eventflow | 1 |
| 5 | Sep 2025 | Theorem, CareerPath | 2 |
| 5 | Sep 2025 | Theorem, SOFFT | 3 |
| 6 | Feb 2026 | Lemma, Dropout | 0 |
| 7 | Apr 2026 | Theorem, Runway | 1 |
| 8 | Jun 2026 | Lemma, Nanko | 2 |
| 9 | Sep 2026 | Theorem, Keenfinity | 1 |
| 10 | June 2028 (expected) | Problem 3.1, Graduation | 2 |
| 11 | none | Conjecture 3.2, A master's | 3 |

Numbers (2.1, 2.2, …) come from the data as today; the table does not fix
them. The lanes above assume Problem 3.1 builds on Keenfinity (see
Decision 1). If it builds on Fontys instead, the graph needs a fifth lane
(checked: SOFFT moves to lane 4, Problem 3.1 to lane 3, Conjecture 3.2 to
lane 2 or 4), and the Fontys arrow runs straight along lane 3 to graduation.

Wide geometry (viewBox units, a starting point the builder may tune):
`x = 6 + slot × 104`, `y = 16 + lane × 88`, width 1320, height about 380
(4 lanes plus the axis; today 348).

**Arrows ("builds on").** All arrows now run from earlier to later, so they
always point right, or straight down or up between neighbours:

- Boxes at least two slots apart: the same S-curve as today, from the right
  edge of A to the left edge of B.
- Neighbouring boxes (they overlap in x, in different lanes): a short
  straight arrow from the bottom (or top) of A to the top (or bottom) of B,
  in the middle of the x-range they share. This is the one new edge shape.
- Where two arrows end at the same box they simply meet at its edge
  (xkcd's merging threads); nothing extra is drawn.

**Year axis.** One hairline (`--rule`) along the bottom of the figure, with
a short tick and a year label under the **left edge of the first box of each
year**: 2019, 2021, 2023, 2024, 2025, 2026, 2028. Labels are STIX at 13px,
`.tabular` figures, `--graphite`. Not the handwriting face: the years must be
read, and Caveat is only for decorative notes (DESIGN_SYSTEM §2). No tick
for Conjecture 3.2, because it has no date. The uneven gaps between the year
labels show honestly that spacing is order, not scale. The axis is not
dimmed on hover.

**What dashed means.** From now on, dashed means only "not happened yet":

| Node | Box | Label line | Title |
|---|---|---|---|
| Axiom | **solid** `--graphite`, 1px (today dashed) | italic `--graphite` | `--ink` |
| Lemma | solid `--pen`, 1px, rose curve | italic `--graphite` | `--ink` |
| Theorem | solid `--pen`, 1.8px, rose curve, bold title | italic `--graphite` | `--ink` |
| Problem, Conjecture | **dashed** `--graphite`, 1px ("3 3") | italic `--graphite` | `--ink` |

Arrows into Problem 3.1 and Conjecture 3.2 are dashed, as the arrow into
the corollary is today. Everything is pencil until it happens; ink is
done work.

**Links.** Both open-problem boxes link to `#open-problems`. Axioms keep
`#definition`; theorems keep their proof page; lemmas keep `#theorem-<slug>`.

**Order in the page source.** The `<a>` nodes are written in time order (the
table above), so Tab and a screen reader walk the path from 2019 to the
conjecture. This replaces the separate text list the inspiration notes
suggested: the nodes already are that list.

**Rejected ideas from the inspiration notes** (no decision needed):

- *Pinned, scroll-driven story or a "play" step-through (Tisser).* Breaks
  "no scroll-jacking" and "content never waits for motion" (§6), and would
  be a second animated thing competing with the hero.
- *Ink weight for duration (Minard).* Stroke weight already tells a theorem
  from a lemma; a second meaning for the same mark is confusing, and
  ongoing work (Keenfinity) has no final length.
- *A "now" line.* It would go stale; the dashed boxes already mark the
  future.
- *Status groups (Clay).* Two items do not need group headings.

### 2. The phone version (narrow)

Today phones get the graph turned on its side. With thirteen slots that
would be about 800px tall with very small boxes. Instead, phones get the
**same nodes as a list in time order, with the arrows drawn as arcs in the
left margin**, like dependency marks pencilled beside a list of results.
Same `LemmaGraph` and `GraphHighlight`, a different layout for `narrow`:

```
2019  ╭── [ Axiom A.1   Math school          ]
2021  │╭─ [ Axiom A.2   SoftUni              ]
2023  │├▶ [ Lemma 2.n   Blooms & Bakes       ]
2024  ││  [ Axiom A.3   Fontys               ]
2025  │╰▶ [ Lemma 2.n   Eventflow            ]
      │   ...
2026  ╰──▶[ Lemma 2.n   Dropout              ]
      ...
2028    ┆▶[ Problem 3.1  Graduation          ]   (dashed)
        ┆▶[ Conjecture 3.2  A master's       ]   (dashed)
```

- One row per node, top = earliest. Each row is a box (same strokes and
  dashes as the wide table) with the label line and the title on **one**
  line: label 13px italic `--graphite`, title 15px `--ink` (on the type
  scale; today's narrow graph uses 11 and 12.5).
- Year labels (13px, `.tabular`, `--graphite`) in a left column, only on the
  first row of each year.
- Arcs leave the left edge of the earlier box and enter the left edge of the
  later one, bulging left in proportion to the distance; longer arcs sit
  outside shorter ones. Same stroke, dash and arrowhead rules as wide.
- Starting geometry (viewBox 340 wide): years 0–36, arcs 36–92, boxes
  92–336, rows 30 high every 38, so 13 rows come to about 500 (today 460).
- Titles use the same rule as the wide graph (full title up to 18
  characters, else `short`).

### 3. §3 becomes "Open problems" (`sections/Corollary.tsx` → `OpenProblems.tsx`)

Written like a list of unsolved problems: a numbered statement, then a
one-line status. Built only from `PaperSection` and `Statement`; no new
component.

```
§3  Open problems

    Problem 3.1 (graduation). Graduate from Fontys with a Bachelor of ICT.
    Status  In progress since September 2024; graduation is expected
            in June 2028.

    Conjecture 3.2 (a master's). A master's, possibly at TU Delft, in
    embedded systems or computer science.                   the plan! ⟵
    Status  Open: a plan, not certain. To prepare, I am self-studying
            calculus for the TU Delft bridging programme.
```

- `Statement kind="Problem" number="3.1" name="graduation"`, **upright**
  (in LaTeX, problems use the definition style).
- `Statement kind="Conjecture" number="3.2" name="a master's" italic`
  (conjectures are set in italics, like theorems).
- The **Status** line reuses the style of the line under each theorem's
  title (`text-[0.9375rem] text-graphite`), starting with the word "Status"
  in `.smallcaps`. Upright, never italic.
- Numbers come from the order of the data, never typed by hand
  (CONTENT_STYLE: numbering is automatic).
- Kept as they are: the `MarginNote` "the plan!" (now on Conjecture 3.2) and
  the `MarginDoodle` "curve" (the line with "now" and "TU Delft?"), placed
  beside Conjecture 3.2's status.
- Removed: "where the circles get closer to the hardware" (not in FACTS.md)
  and the "Proof sketch" paragraph. "Learning Dutch" stays in Note 1.3.

### 4. Names, anchors and data

| Where | Today | After |
|---|---|---|
| Section id and anchor | `#corollary` | `#open-problems` (not live on `main` yet, so no old links to keep) |
| `Navbar` | "§3 Corollary" | "§3 Open problems" |
| `useActiveSection` ids | `corollary` | `open-problems` |
| `profile.ts` | `corollary` object | `openProblems`: an ordered list of two items with kind, name, statement, status, short title, graph title, expected date (graduation only) and `uses` |
| `profile.ts` `axioms` | no date | add a start date for ordering only: 2019, 2021, Sep 2024 |
| `LemmaGraph` node | one "Corollary 3.1 / TU Delft, next" node | two nodes: "Problem 3.1 / Graduation" and "Conjecture 3.2 / A master's" |
| `Proof.tsx` `UsedIn` | "Used in Corollary 3.1 (what's next)" | "Used in Problem 3.1 (graduation)", only on the project Problem 3.1 builds on (none if it builds on Fontys) |
| Blooms & Bakes (from the content branch) | n/a | needs `start` Sep 2023 and `uses: ["softuni"]`; its `short` must fit a box (14 characters or fewer) |

No change to the page's metadata, JSON-LD, link-preview image or sitemap:
none of them mention the corollary or TU Delft (checked).

**Docs the builder updates in the same branch** (proposed wording):

- DESIGN_SYSTEM §3 sketch: `§3 │ Open problems`.
- DESIGN_SYSTEM §4: `profile.ts` holds "… axioms, open problems, …".
- DESIGN_SYSTEM §5.5, `LemmaGraph` row: "§2's figure, in time order: every
  result in order of its start date, left to right, with year labels
  underneath, ending with the open problems of §3. An arrow from A to B
  means B builds on A. Dashed means not happened yet. Hover or focus a node
  to light up everything it builds on. Phones get the same nodes as a list
  in time order, with the arrows as arcs on the left."
- FACTS.md "Known differences" items 4 and 5: **Dimitar** strikes them after
  the merge (only he edits FACTS.md).

Not changed: the order of the theorem and lemma statements under the graph
(newest first), the hero, the § numbering, the hover and focus behaviour.

## States

- **Laptop (1280px):** the whole graph is visible at once, no scrolling
  inside it; Math school at the far left, Conjecture 3.2 at the far right,
  year labels underneath. Tablet (768px) and laptop (1024px) use the same
  wide graph, scaled as today.
- **Phone (375px):** the time-ordered list with arcs, about 500px tall, no
  sideways scrolling. §3 statements run full width with the labels inline
  (as `StatementLabel` already does below `lg`); margin note and doodle are
  hidden (as today).
- **Light and dark:** tokens only (`--ink`, `--graphite`, `--pen`, `--rule`,
  `--paper`); dashed graphite reads as pencil on paper and chalk on the
  board.
- **Reduced motion:** nothing new moves. The only motion is the existing
  200ms dimming on hover or focus, which is a state change.
- **Without JavaScript:** the finished graph and both statements; hovering
  does nothing, as today.
- **Keyboard and screen reader:** Tab moves through the graph in time order;
  the focus ring is the existing red outline on the box. The figure's
  label becomes "What led to what, in time order: each link is a result with
  its dates and what it builds on". Each node's label adds its dates:
  "Lemma 2.n: Blooms & Bakes, Sep 2023 – Feb 2024, builds on Axiom A.2";
  "Axiom A.1: Math school, 2019 – 2024"; "Axiom A.2: SoftUni, since 2021";
  "Axiom A.3: Fontys, since Sep 2024"; "Problem 3.1: Graduation, expected
  June 2028, builds on …"; "Conjecture 3.2: A master's, a plan, not certain,
  builds on Problem 3.1". The year axis is hidden from screen readers (the
  dates are in the labels).
- **Print:** the wide graph, as today, with the axis; dashed boxes print
  dashed. §3 does not split a statement from its status line.

## Text

Every new or changed piece of text, with its source.

| Text | Where | FACTS.md |
|---|---|---|
| "Open problems" | §3 title, navbar ("§3 Open problems") | FACTS item 4 under "Known differences" |
| "Problem 3.1 (graduation). Graduate from Fontys with a Bachelor of ICT." | §3 | Education: Fontys, Bachelor of ICT, Eindhoven |
| "Status: In progress since September 2024; graduation is expected in June 2028." | §3 | Education: since September 2024; graduation expected June 2028 |
| "Conjecture 3.2 (a master's). A master's, possibly at TU Delft, in embedded systems or computer science." | §3 | Education: plans a master's, possibly at TU Delft (embedded systems or computer science); present it as a plan |
| "Status: Open: a plan, not certain. To prepare, I am self-studying calculus for the TU Delft bridging programme." | §3 | Education: not certain; self-studies calculus for the TU Delft bridging programme |
| "the plan!" | margin note (kept) | decorative, unchanged |
| "Graduation", "A master's" | graph box titles | as above |
| 2019, 2021, 2023, 2024, 2025, 2026, 2028 | year axis | Education (2019, 2021, Sep 2024, June 2028); project dates under "Work and projects" |
| Node dates in screen-reader labels | graph | each entry's dates in FACTS.md; SoftUni "since 2021" (start only; no end date is stated) |
| "Figure 1. What led to what, from 2019 to the open problems of §3, in order of start date (the spacing is not to scale). An arrow from A to B means B builds on A, the way a proof cites a lemma; dashed boxes are still open. Point at a result to light up everything it builds on; select it to read its proof." | caption | 2019: Education (mathematics high school) |
| "Used in Problem 3.1 (graduation)." | proof page of the project Problem 3.1 builds on | depends on Decision 1 (a draft link, like all `uses`) |

Removed: "Next: a master's at TU Delft in embedded systems or computer
science, where the circles get closer to the hardware." (it stated the plan
as a fact) and "Proof sketch. Bachelor of ICT at Fontys, expected June 2028.
In the meantime I am self-studying calculus for the TU Delft bridging
programme and learning Dutch."

## Acceptance criteria

**Visual critic** (screenshots at 1280 and 375, light and dark):

- [ ] Wide: reading left to right gives the path in date order; the first
      box is Math school and the last is Conjecture 3.2.
- [ ] Wide: each year label sits under the left edge of the first box of
      that year; no labels overlap; there is no label for Conjecture 3.2.
- [ ] No arrow passes through a box and no two arrows cross. Every arrow
      points right, or straight down or up between neighbouring boxes.
- [ ] Only Problem 3.1, Conjecture 3.2 and the arrows into them are dashed;
      axioms are solid graphite.
- [ ] Hovering or focusing Conjecture 3.2 lights up its whole chain back to
      the axioms; everything else dims.
- [ ] Phone: rows in time order, year labels on the left, arcs never cover
      text, nothing scrolls sideways, the figure is at most about 520px tall.
- [ ] §3 reads as two statements, each with one Status line; the problem is
      upright, the conjecture italic; nothing says the master's is certain.
- [ ] The hero is still the only bold thing; the graph is no louder than
      today (same strokes, no new colour).
- [ ] Print preview: the wide graph with its axis, §3 not split.

**Fact checker:** every sentence in the Text table matches FACTS.md; no
text says or implies an admission to TU Delft.

**Automatic checks:** `npm run check` passes (lint, types, build, axe,
pages, visual). The home-page visual baselines change on purpose: update
them with the `update-baselines` label (CHECKS.md). A search of `src/` for
"corollary" finds nothing.

## Amendment 1: arrows show where each project came from (December 2026)

Dimitar reviewed the built graph. The "builds on" arrows between projects
were guesses and read wrongly (for example, "Math school → Dropout" read
as if he dropped out). Decided with him; facts are in FACTS.md ("Fontys
semesters" and "Where each project came from"). This replaces the arrows
and lanes in the Design section; everything else stands.

- **Axiom A.1 is "High school"** (2019 – 2024), not "Math school". Its only
  arrow goes to Fontys (A.3).
- **SoftUni (A.2) → Blooms & Bakes only.**
- **Fontys (A.3) → each Fontys project:** Eventflow, CareerPath, SOFFT
  Dashboard, Dropout Predictor, Runway AI Stylist, Keenfinity.
- **Nanko** stands on its own at its date (Jun 2026), with no arrow into it.
- **No arrows between projects.** Keenfinity → Problem 3.1 → Conjecture 3.2
  stay as approved (dashed).
- **Semester braces.** Under the year axis, a curly brace (thin `--graphite`
  hairline, like a brace in a proof) spans the projects of each Fontys
  semester, labelled in small text: "Semester 2 · Software", "Semester 3 ·
  Full-Stack", "Semester 4 · Machine Learning", "Semester 5 · Internship".
  Semester 1 has no project and gets no brace. Hidden from screen readers;
  instead each Fontys project's label names its semester ("…, Semester 3,
  Full-Stack"). On phones, the semester appears in the year gutter or as a
  small label beside the first project of that semester; no braces needed.
- **Words that change:** the figure caption and the §2 margin note say the
  arrows show where each result came from, not what it builds on. The
  "Builds on …" line under each project and the "Used in" lines follow the
  new links.
- Lanes may be re-planned for the new arrows; the rules stay: time order
  left to right, no crossing arrows on the wide graph, no arrow through a
  box, Conjecture 3.2 last.

## Amendment 2: drawn to scale, scrolling sideways (December 2026)

Dimitar saw that with every result in its own evenly spaced slot, the
semester braces seemed to overlap although the semesters were months
apart. Decided with him: draw the wide graph to scale by month and let it
scroll sideways, the simple way (a frame that scrolls; no pinned scroll
story yet, which stays a possible later step).

- One month is 30 units. Gaps of more than 18 months (2019–2021,
  2021–2023, 2027–2028) are shortened, with a break `//` on the axis.
- Year labels sit on each January; braces run from each semester's first
  month to its last, with a three-line label: number, name, dates.
- The figure scrolls sideways in its own frame on tablets and up; phones
  keep the time-ordered list. In print it shrinks to the page.
- The arrows out of Fontys share a trunk below it and branch to each
  result, so none cross. Keenfinity moves below the trunk (lane 3).
- The §2 handwritten note lives inside the scrolling frame and points at
  the Fontys box, so it moves with the graph.
- The caption says the figure is drawn to scale, that quiet years are
  shortened, and to scroll sideways.

## Decisions for Dimitar

1. **What does Problem 3.1 (graduation) build on in the graph?**
   - (a) Keenfinity, as the corollary does today: the path runs on from
     your latest work into the future, the graph keeps 4 lanes and today's
     height. Only true if the internship counts toward your Fontys degree;
     FACTS.md does not say so yet.
   - (b) Fontys (A.3): certainly true, but needs a fifth lane (about 80px
     taller) and a long arrow across the middle of the figure.
   - **Recommendation:** (a), if you confirm the internship is part of the
     degree (then add that to FACTS.md); otherwise (b). Either way,
     Conjecture 3.2 builds on Problem 3.1 (a master's needs the bachelor).
     Like all "builds on" links, these are drafts until you approve them.
2. **Wording of §3.** Approve or edit the two statements and Status lines in
   the Text table. **Recommendation:** keep them this short; the "Status"
   line is where the honesty lives ("a plan, not certain").
3. **Phone layout.** (a) the time-ordered list with arcs, about 500px tall;
   (b) the wide graph turned on its side as today, about 800px tall with
   small boxes; (c) the scout's idea: the wide graph in a frame that scrolls
   sideways, plus a separate text list. **Recommendation:** (a). It is
   readable at 375px, keeps the arrows, needs no sideways scrolling (which
   hides most of the figure), and does not show the same content twice.
