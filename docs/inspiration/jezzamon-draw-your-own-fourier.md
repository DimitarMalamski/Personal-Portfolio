# Jez Swanson: draw your own, and the circles redraw it

- **Link:** https://www.jezzamon.com/fourier/index.html
- **Seen:** December 2026
- **Technique:** an interactive essay on Fourier transforms. Near the end
  there is a blank square canvas labelled "Draw here!" with an "Undo"
  button. You draw a line with the mouse or finger; as soon as you let go,
  a second canvas underneath shows a chain of thin circles (pale blue,
  hairline) spinning end to end, and the pen at the tip of the chain
  redraws your line. A slider under it sets how many circles are used,
  so you can watch the drawing go from a rough loop to an exact copy.
  The page header itself is a band of thin sine waves moving slowly
  behind the title.

## Why it works

- **The visitor becomes the author.** Seeing the math redraw *your own*
  scribble is far more memorable than watching a prepared drawing.
- **Instant reward.** No button to press: release the pointer and the
  circles start.
- **The construction is visible.** The circles are drawn in a hairline,
  quieter than the line they produce, so you see both "how" and "what".

## How it would translate to the notebook

- Our hero already runs Fourier epicycles over a recorded drawing
  (`lib/fourier.ts`, `lib/heroPath.ts`, the canvas in `Hero.tsx`). The
  new part is the input: a "your turn" mode where the visitor's stroke
  (Pointer Events, sampled to the same number of points) is transformed
  and replayed by the same code.
- Ink: the visitor's stroke in `--graphite` pencil; the redrawn line in
  `--pen`; circles in `--rule`, as today. A Caveat hand note beside the
  figure: "your turn: draw something here".
- The circles slider in "How is this drawn?" already exists; in draw mode
  it would act on the visitor's drawing.

## What not to copy

The pink header, the page's colours and illustrations, the explanatory
text, the code.

## Risks

- **Phones:** drawing on a canvas fights with scrolling. Draw mode must be
  opt-in (a "your turn" button that turns the area into a drawing
  surface, then back), never the default touch behaviour.
- **Keyboard and screen readers:** drawing is pointer-only. Offer a
  keyboard alternative (pick one of a few preset shapes) and keep the
  existing description of the figure.
- **Recruiters:** most will not draw. The default state must still be
  the finished drawing with the name readable; the toy is a reward for
  the curious, not the message.
- **Speed:** plain canvas and our own code, no library; the DFT of a few
  hundred points is instant.
