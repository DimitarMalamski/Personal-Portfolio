# Nielsen Norman Group: horizontal scrolling on desktop

- **Link:** https://www.nngroup.com/articles/horizontal-scrolling/
- **Seen:** December 2026 (the article itself is from April 2014)
- **Technique:** not a design but usability findings. On desktop, people
  scroll down by habit; mouse wheels reinforce it. Thin horizontal
  scrollbars are hard to steer, arrows that only show on hover are often
  never found, and essential content placed behind a sideways scroll is
  likely to be missed. Sideways scrolling is acceptable for secondary
  content, when there are always-visible arrows (usable by click and
  keyboard), partly visible neighbours that show there is more, and a
  position indicator that says how much is left.

## Why it matters here

Figure 1 is about 2500px wide and opens at 2019; the projects are at the
far right. A mouse user without a trackpad has to find and drag the
scrollbar (or know shift + wheel). By these findings, the most important
part of the figure is the part most likely to be missed.

## How it would translate to the notebook

A checklist for `.graph-scroll`, in order of value:

1. Put what matters in view first: open the frame at the newest end, or
   make sure the projects are in the first view.
2. Show that there is more: a fade at the edge where content is cut, and
   a box cut in half at the edge rather than a clean gap.
3. Always-visible controls, not hover-only: "earlier" / "later" text
   links under the figure, reachable by Tab.
4. A position indicator: the overview strip (see the Vega-Lite note), or
   at least the year range in view written in the caption line.
5. Never let the figure be the only place a fact lives: every result in
   it is also a statement in §2, so a reader who never scrolls loses
   nothing but the shape.

## What not to copy

Nothing visual; this is evidence for decisions.

## Risks

The findings are old and from general websites, not portfolios. Trackpad
users scroll sideways easily, so test with a plain mouse wheel too.
