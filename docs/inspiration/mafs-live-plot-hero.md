# Mafs: a live plot as the hero

- **Link:** https://mafs.dev/
- **Seen:** December 2026
- **Technique:** the home page of a React library for interactive math.
  The top is plain: a large serif title (a Computer Modern style face),
  one subtitle and one button, on a dark background. Below it, a function
  curve runs across the full width as a thin line. A Riemann sum under the
  curve is drawn as thin vertical bars: green where the area is above the
  axis, pink where it is below. Two round handles sit on the axis at the
  ends of the interval; dragging one (we dragged the right one leftward)
  changes the interval at once, and the bars are recomputed while you
  drag. No text explains it: the handles look draggable and that is all.

## Why it works

- **It shows instead of claims.** The page's message is "interactive
  math in React", and the first thing below the title *is* interactive
  math.
- **One affordance.** Two handles, one thing to change. Nothing to read.
- **Typography carries the tone.** A classic math serif for the title
  makes a code library look like a paper.

## How it would translate to the notebook

- A hero figure with **one draggable handle** whose meaning is obvious:
  for example a point on the axis that sets the number of circles of the
  Fourier drawing, or the parameter k of a rose curve r = cos(kθ) (the
  plates' roses), with the formula typeset next to it in STIX italic and
  the number updating live (`.tabular`).
- Bars or hatching in `--pen` at low opacity; the handle a `--pen` dot
  with the 2px `--margin` focus ring; the axis in `--graphite`.
- The handle is a native `<input type="range">` underneath (styled as the
  dot), so keyboard and screen readers get it for free.

## What not to copy

The green/pink colours, the dark navy background, the layout of their
landing page, their example function.

## Risks

- **Mafs itself is about 93 KB gzipped** (bundlephobia, 0.21.0) and has
  not had a release since March 2025; for one handle on one curve,
  hand-written SVG is lighter (see `tools-for-hero.md`).
- A draggable thing at the top of a phone screen can catch scroll
  gestures: the handle must be small and the plot itself not draggable.
- Recruiters may never touch it; the default value must already give a
  beautiful curve.
