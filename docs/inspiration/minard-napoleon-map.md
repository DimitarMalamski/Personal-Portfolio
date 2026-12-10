# Minard: the 1869 map of Napoleon's Russian campaign

- **Link:** https://en.wikipedia.org/wiki/Charles_Joseph_Minard (the map is
  described and reproduced there)
- **Seen:** December 2026
- **Technique:** a single band traces the army along its route. The band's
  width is the number of men, its colour gives the direction (advance or
  retreat), and dates are pinned to places along the path, so the route
  doubles as a timeline. Temperature runs underneath on a matching axis.
  Tufte called it perhaps the best statistical graphic ever drawn.

## Why it works

- Time is not a separate axis: it is the direction of travel, so you
  cannot read it wrongly.
- Width is a quantity you feel (loss), not a number you look up.
- One look gives the story; a second look gives the detail.

## How it would translate to the notebook
Borrow two ideas for `LemmaGraph`: (1) make the left-to-right direction
itself the timeline, with a few dated tick labels along the bottom in the
handwriting face (2019, 2022, 2024, 2026); (2) let one thing vary in width
or weight. For example, ink weight could show how long a project ran, so
the school axiom is a thin line and the internship a thick one. Only use
this if it stays honest and simple.

## What not to copy
The war theme and the dense six-variable layout. One extra encoding is
enough for a portfolio.

## Risks
Too many encodings make a recruiter work. Keep it to date plus at most one
more. Needs a text alternative listing the nodes in order.
