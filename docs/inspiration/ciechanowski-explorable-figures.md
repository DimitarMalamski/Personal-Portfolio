# Bartosz Ciechanowski: figures you can turn

- **Link:** https://ciechanow.ski/gears/
- **Seen:** December 2026
- **Technique:** a long explanatory essay where almost every paragraph is
  followed by a small live figure (about 30 canvases on this page). Each
  figure does one thing: a few you drag to rotate, and many have a slider
  under them that changes one quantity (there are dozens of sliders on
  the page) while the drawing updates at once. Moving figures have a
  small play/pause button in the corner. The text tells you what to try
  ("drag the slider and notice …"), then explains what you saw.

## Why it works

- One parameter per figure: the reader learns by moving the thing the
  sentence is about, not by reading a legend.
- The figure answers immediately, so it feels like a pencil sketch you
  can redo, not an animation you wait for.
- Figures are small and sit in the text column, so the essay stays an
  essay.

## How it would translate to the notebook

- **Proof pages, not the home page.** One proof could get one "turnable"
  figure: `ProofChart` with a slider for the one number the proof is
  about (a threshold, a training step), redrawing the solid series and
  moving the highlighter mark. The caption tells the reader what to try.
- **The hero, as a figure:** a quiet slider "number of circles" under the
  finished Fourier drawing would show the math of the drawing in one
  move (few circles: a rough loop; many: the drawing). This is the
  clearest "drawn by math" demonstration the site could have, and it
  uses code that already exists (`lib/fourier.ts`).
- Slider styling in ink: a hairline track in `--rule`, a small pen-blue
  knob, a 13px tabular value next to it.

## What not to copy

The 3D renderings, the colour palette, the essay text, the custom canvas
code.

## Risks

- His sliders are plain `div`s with no ARIA and the play buttons have no
  label: a native `<input type="range">` with a visible label must be
  used instead.
- Must respect reduced motion (no auto-play; the slider still works,
  because it is user-driven).
- Recruiters will not play: the default state must already show the
  point, and the figure must not delay the content.
- Canvas cost on phones; render the static final state there.
