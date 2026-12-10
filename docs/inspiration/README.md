# Inspiration

References from other sites, studied for their **technique**, never copied.
The inspiration scout adds notes here; anyone can. One file per reference.

| Reference | Technique | Could become | Added |
|---|---|---|---|
| [Tisser: agent workflow](tisser-agent-flow.md) | A pinned diagram that tells a five-step story as you scroll | The lemma graph walked through in time order | Dec 2026 |
| [xkcd 657: Movie Narrative Charts](xkcd-movie-narrative-charts.md) | Time on x, one line per character, lines merge where they meet | Lemma graph with arrows that merge on shared axioms | Dec 2026 |
| [Minard's map of 1812](minard-napoleon-map.md) | The route itself is the timeline; width carries one quantity | Left-to-right year ticks plus one honest extra encoding | Dec 2026 |
| [Wikipedia: unsolved problems](wikipedia-unsolved-problems.md) | Name, colon, one-line statement, partial results in the sentence | §3 Open problems: Problem 3.1 and Conjecture 3.2 | Dec 2026 |
| [Clay: Millennium Problems](clay-millennium-problems.md) | Status as the grouping (active, unsolved, solved) | Status line, later a "resolved" move | Dec 2026 |
| [Knight Lab TimelineJS](knightlab-timelinejs.md) | A to-scale strip wider than its frame, moved by always-visible "last" / "back to start" buttons | Figure 1 opening at the newest end, with "earlier / later" links | Dec 2026 |
| [Vega-Lite: overview and detail](vega-lite-overview-detail.md) | A 60px miniature of the whole range with a window that drives the big view | A one-line overview strip under Figure 1 | Dec 2026 |
| [NN/g: horizontal scrolling](nngroup-horizontal-scrolling.md) | Evidence: sideways content is missed unless cued (arrows, cut-off items, position) | Checklist for the graph's scroll frame | Dec 2026 |
| [Scroll-driven Animations demos](scroll-driven-shadows-progress.md) | CSS-only edge fades and reading progress tied to scroll position | Paper-coloured fades on the graph frame; a pencil progress stroke | Dec 2026 |
| [Gwern.net: popups and reader aids](gwern-popups-and-reader-mode.md) | Hover previews of cross-references, sidenotes, a metadata block for skimming | Previews of "From Axiom A.3"-style references | Dec 2026 |
| [Distill: front matter and asides](distill-byline-and-margin-asides.md) | A two-second byline strip, margin asides, captions that state the takeaway | Front matter under the hero; Figure 1 caption leading with its point | Dec 2026 |
| [Brittany Chiang: sticky index](brittany-chiang-sticky-index.md) | Active-section index; hovering one entry dims the rest | §2 statements dim to graphite and light their node in Figure 1 | Dec 2026 |
| [Bartosz Ciechanowski: Gears](ciechanowski-explorable-figures.md) | Small live figures with one slider each, explained by the text | A "number of circles" slider for the Fourier drawing; one turnable proof chart | Dec 2026 |
| [Aleksandar Ivanov: huge type, one big visual](aiivanov-typographic-hero.md) | Words fitted edge to edge with container units, letters rising from a mask, one big visual revealed with `clip-path` | The name set large in STIX over one big Fourier figure, without an intro screen | Dec 2026 |
| [Jez Swanson: draw your own Fourier](jezzamon-draw-your-own-fourier.md) | The visitor draws; spinning circles redraw it at once | A "your turn" mode for the hero drawing | Dec 2026 |
| [Mafs: a live plot as the hero](mafs-live-plot-hero.md) | One curve with two draggable handles, recomputed while dragging | One handle on a hero curve (circles, or a rose's k), formula updating live | Dec 2026 |
| [Acko.net: the curves become the name](acko-curves-become-the-name.md) | Lines sweep in and settle into the site's name; plays once, replay button | Epicycles writing a signature above the typeset name | Dec 2026 |
| [Paper.js: a curve with its handles](paperjs-curve-with-handles.md) | A full-screen curve that shows its tangent handles; a click toggles smooth and straight | "Show the construction": the circles kept in pencil under the pen line | Dec 2026 |
| [Tools for an interactive hero](tools-for-hero.md) | Comparison of libraries (size, React 19, reduced motion, fit) | The choice of tool for the new hero | Dec 2026 |

## Template

```markdown
# Site name: what part

- **Link:** https://...
- **Seen:** Month YYYY (sites change; describe what was there)
- **Technique:** the mechanism, in our own words.

## Why it works

## How it would translate to the notebook
Which components and tokens it would use; what it becomes in pencil and ink.

## What not to copy
Their colours, illustrations, branding, text.

## Risks
Accessibility, phones, speed, recruiters' 30 to 60 seconds.
```
