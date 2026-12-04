# Vega-Lite: overview and detail

- **Link:** https://vega.github.io/vega-lite/examples/interactive_overview_detail.html
- **Seen:** December 2026
- **Technique:** two charts of the same time series stacked on top of
  each other, both the same width. The bottom one is a 60px-tall
  miniature of the whole range. Dragging across it draws a selection
  window (a "brush"); the big chart above shows only the selected months.
  With no selection, the big chart shows everything. This is the classic
  "focus + context" pattern: the miniature is both a map and a control.

## Why it works

- The reader always sees the whole shape and where they are inside it.
- The miniature costs very little height (60px) for a lot of orientation.
- It replaces the browser's thin scrollbar, which people find hard to
  steer (see the NN/g note), with a target the size of the figure.

## How it would translate to the notebook

An "overview strip" under §2's Figure 1, on laptops only:

- A one-line, page-width miniature of the time axis: year ticks in 13px
  `--graphite` tabular figures, the `//` break, and a small pen dot for
  each result (no labels, no rose curves: they belong to the graph).
- A rectangle in `--pen` outline shows the part visible in the frame
  above; it moves as the frame scrolls, and clicking the strip scrolls the
  frame there. Dragging the rectangle pans.
- It reads as a figure detail, so it lives inside the same `<figure>`; the
  caption gains one sentence ("The strip below shows the whole timeline;
  the box is the part in view.").
- It can be drawn from the same layout function as the wide graph (only
  x positions), so it never disagrees with it.

## What not to copy

The area-chart look, the default blue fill, the chart's sans-serif axes.

## Risks

- A brush is mouse-only by default. The strip must be decorative for
  screen readers (the frame and its links stay the real way in), and
  keyboard users get the "earlier / later" links instead.
- Must not add motion: the rectangle follows the scroll, nothing animates
  by itself.
- Hidden on phones and in print.
- One more thing to look at; keep it one line tall and quiet, or it
  competes with the hero drawing.
