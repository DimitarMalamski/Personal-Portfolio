# Acko.net: the curves become the name

- **Link:** https://acko.net/
- **Seen:** December 2026
- **Technique:** the personal site of a graphics and math writer. The
  header is a WebGL scene. At load you see soft white diagonal bands;
  then thick 3D ribbons (dark blue, light blue, cream, a thin red tube)
  sweep in from the edges, curl around each other and, after about four
  seconds, settle so that their loops spell the site's name in a
  rounded script, with a few arrows pointing up out of it. The tagline
  and the author's name sit at the lower right with a play button that
  replays it. Scrolling down, the knot stays as the header image above
  the list of posts.

## Why it works

- **The name is the figure.** Instead of a title next to a picture, the
  picture resolves into the title. The "aha" moment (lines that looked
  random were writing a word) is what makes it memorable.
- **Motion with an ending.** It plays once and comes to rest; it is not
  a loop you have to ignore.
- **A replay button** makes the motion optional and repeatable.

## How it would translate to the notebook

- Quiet version: a few `--pen` and `--graphite` pen lines start as
  plain curves on the graph paper (a sine, a circle, a spiral) and are
  morphed, or traced by the epicycles, into a handwritten "Dimitar"
  (recorded on `/draw`, like today's drawing). The typeset name in STIX
  appears under it as the real h1. 2D, no 3D, no ribbons.
- Simpler still: the Fourier drawing *is* a signature. The epicycles
  write the name in one stroke, and the h1 sits beneath like the typed
  name under a signature on a letter.
- Keep "Replay" (we already have it in "How is this drawn?").

## What not to copy

The 3D ribbons, the shading, the colour palette, their lettering and
logo, the arrows.

## Risks

- **Speed:** a WebGL header is heavy (Three.js is about 181 KB gzipped);
  a 2D canvas or SVG is enough for our version.
- **Waiting:** four seconds before the name is legible is too long for
  recruiters. The typeset h1 must be readable at first paint; the drawn
  signature is the bonus.
- **Reduced motion and no JS:** show the finished signature as an SVG
  path, which we already do for the current drawing.
- **Legibility:** a hand-drawn name must not be the only place the name
  is written; it is decoration (`aria-hidden`) next to the real h1.
