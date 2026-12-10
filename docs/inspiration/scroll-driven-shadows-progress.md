# Scroll-driven Animations demos: scroll shadows and reading progress

- **Link:** https://scroll-driven-animations.style/ (demos "Scroll
  Shadows" and "Progress Bar")
- **Seen:** December 2026
- **Technique:** two CSS-only effects tied to scroll position, with no
  JavaScript.
  - *Scroll shadows:* a scroll container gets two sticky pseudo-elements
    at its edges, each a soft gradient. Their opacity is an animation whose
    timeline is the container's own scroll position, so the shadow at an
    edge appears only when there is content beyond that edge, and only
    when the box can scroll at all.
  - *Reading progress:* a fixed one-pixel-high bar at the top of the page,
    scaled on the x-axis from 0 to 1 by the page's scroll timeline.
    Animating a transform (not the width) keeps it smooth.

## Why it works

- The cue is exact: a fade means "there is more here", and it vanishes at
  the end, so readers learn the frame has edges.
- Pure CSS: no layout shift, no script, nothing to break with JavaScript
  off. Browsers without support simply show no fade.

## How it would translate to the notebook

- **Graph frame edges:** on `.graph-scroll`, a fade from `--paper` to
  transparent (not a shadow: the page is paper, §3 "no shadows") at the
  left and right edges, driven by the frame's horizontal scroll. Works in
  light and dark because it uses the paper token.
- **Reading progress as pencil:** instead of a bar at the top, the red
  margin line of `NotebookColumn` could get a thin `--graphite` pencil
  stroke that grows down beside it as the page is read. It is the
  notebook's own mark, so it does not add a new element. Optional, and
  only worth it if it stays almost invisible.

## What not to copy

Their grey demo boxes, emoji controls and system fonts.

## Risks

- The fade must not cover text that a reader needs; keep it narrow
  (about 32px) and make sure a box under it is still legible.
- With reduced motion, a scroll-linked fade is not "motion" in the
  animation sense, but the progress stroke should be hidden to be safe.
- Firefox support for scroll timelines has lagged; the effect must be an
  enhancement only.
