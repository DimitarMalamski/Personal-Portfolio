# Paper.js: a curve that shows its construction

- **Link:** http://paperjs.org/
- **Seen:** December 2026
- **Technique:** the home page of a vector-graphics library. Under a thin
  header, the whole first screen is one black filled shape whose top edge
  is a smooth Bézier curve, like a row of hills. Every anchor point shows
  its two tangent handles as thin blue lines with small dots, and the
  hills sway slowly on their own (the shape changes between screenshots a
  few seconds apart). A click on the figure switches the curve from
  smooth to straight: the hills become a polygon and the handles vanish;
  the library's job ("smooth these points") is shown by turning it off.
  A small "Source" button opens the code of the figure.

## Why it works

- **Construction lines are beautiful.** Showing the handles turns a
  decoration into a diagram: you see the curve *and* the maths that
  makes it.
- **One click, one idea:** smooth vs. straight is the whole lesson.
- **It is the entire first screen** and still calm, because it is one
  shape in two colours.

## How it would translate to the notebook

- This is exactly the notebook's "show your work" habit: a pen curve with
  its construction lines in pencil (`--graphite` at low weight) and its
  points as small dots, like a geometry exercise.
- For our Fourier drawing: a toggle "show the construction" that keeps
  the spinning circles visible in `--rule` after the drawing ends, or a
  click that switches between the drawing with 3 circles and with all
  of them (the existing slider's two ends).
- A "Source" link becomes "How is this drawn?" (already present).

## What not to copy

The black fill, the cyan handles, the monospace logo, their example.

## Risks

- **Endless swaying** is motion that never stops; our system allows only
  one repeating motion (§6). Ours would draw once and rest.
- A click target the size of the screen is a surprise; use a labelled
  control instead (a native button), so keyboard users get it.
- Paper.js is about 119 KB gzipped; our curves need no library.
