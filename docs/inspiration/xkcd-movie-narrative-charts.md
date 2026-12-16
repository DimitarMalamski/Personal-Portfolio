# xkcd 657: Movie Narrative Charts

- **Link:** https://xkcd.com/657/
- **Seen:** December 2026
- **Technique:** time runs left to right. Each character is one hand-drawn
  line. Lines that run together mean "same place"; they merge into one bar
  and split again. Dotted segments mark alternate versions. Nothing is
  labelled except the line ends, yet the whole plot reads at a glance.

## Why it works

- The one rule (x is time, lines are people) is learned in two seconds.
- Convergence is the story: you see where threads meet, not just a list.
- Dotted versus solid carries a second meaning without a legend.
- It is one static image, so there is no scroll cost and it shrinks to a phone.

## How it would translate to the notebook
In `LemmaGraph`, x becomes the year. Each node sits at its date; "builds on"
arrows are lines that run back to the earlier node and merge where several
projects share an axiom (SoftUni or Fontys). Hover or focus keeps lighting
up what a node builds on. Dashed pencil for "not yet reached" (the future
columns), ink for done.

## What not to copy
The film content, the comic panels, the joke alt text and the wobbly
"xkcd" handwriting font.

## Risks
Merging lines can become a tangle with more than about 8 nodes, so keep
the line count low. It is a picture, so each node still needs real text
and an ordered list for screen readers. Narrow phones need the same figure
rotated or scrolled sideways inside its own frame.
