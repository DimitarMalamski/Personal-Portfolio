# Knight Lab TimelineJS: the time-navigation strip

- **Link:** https://timeline.knightlab.com/ (the "Women in Computing"
  example embedded on the home page)
- **Seen:** December 2026
- **Technique:** a two-part timeline. The top two thirds show one event
  at a time; the bottom strip (about 170px tall) is the whole time axis,
  drawn to scale (centuries as ticks), with a marker per event. The strip
  is much wider than the frame (about 2200px in an 800px pane) and slides
  sideways under a fixed window. Four always-visible buttons sit at its
  left edge: zoom in, zoom out, "Go to the last slide" and "Return to
  title". The previous and next arrows beside the event carry the name
  and date of the neighbour in their accessible label ("next, Ada
  Lovelace, December 10, 1815 …"). Choosing an event slides the strip so
  that event is centred; the frame is focusable (`tabindex="0"`).

## Why it works

- The to-scale axis is kept, but the reader never has to steer a
  scrollbar: buttons and markers move the strip for them.
- "Go to the last slide" is a one-click jump to the newest end; "Return
  to title" is the way back. Both ends are always one click away.
- Zoom changes the scale instead of the frame, so a reader can trade
  "to scale" for "all at once" when they want the overview.
- Arrow labels say where they lead, so the next step has a clear scent.

## How it would translate to the notebook

For `LemmaGraph`'s wide frame (`.graph-scroll`):

- Under the frame, two quiet text links in 15px small caps, left and
  right: "earliest" and "latest", plus "earlier" / "later" steps of one
  frame width. Plain underlined links, no arrow glyphs (§9).
- Open the frame at the latest end on first view, so a recruiter sees the
  projects first; the caption says the past is to the left.
- The frame becomes a focusable region with a name ("Figure 1, scrolls
  sideways") so keyboard users can scroll it with the arrow keys, as
  TimelineJS does with its frame.
- Zoom is not needed: the existing "quiet years shortened" rule already
  does the job of zooming out where nothing happens.

## What not to copy

The slide layout with big images, the grey menubar icons, the
magnifying-glass zoom buttons, the sans-serif type.

## Risks

- Buttons that animate the scroll must jump instantly with reduced motion.
- Opening at the latest end must not hide that the graph starts earlier:
  an edge fade on the left and the caption have to say so.
- Phones keep the vertical list; none of this applies there.
- Print already shrinks the figure to the page; hide the buttons in print.
