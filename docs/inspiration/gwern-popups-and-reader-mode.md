# Gwern.net: link popups, sidenotes and reader mode

- **Link:** https://gwern.net/design (the site's own description of its
  features; any essay on the site shows them)
- **Seen:** December 2026
- **Technique:** a long-form essay site where reading aids are layered on
  plain HTML.
  - *Popups:* hovering a link (tapping on phones, where it becomes a
    popover) opens a small frame with a preview of the target (the first
    screen of a page, a PDF's first page); for annotated links, a
    metadata block and a summary instead.
    Popups can be pinned, moved and nested.
  - *Sidenotes:* on wide screens, footnotes sit in the margins beside the
    sentence; narrower screens fall back to popup footnotes.
  - *Up and down arrows* after a link mark an in-page cross-reference to
    an earlier or later section.
  - *Skimming aids:* a metadata block at the top (status, confidence,
    importance) and an abstract, so a reader can decide in seconds.
  - *Reader mode:* a toggle next to the theme switch that removes link
    icons and underlines for a plainer page.
  - Everything is progressive enhancement: the core text needs no
    JavaScript.

## Why it works

- A cross-reference costs nothing to check: the reader sees the cited
  section without leaving their place.
- The metadata block is the "skim mode": the most important facts first,
  in a fixed format the eye learns.

## How it would translate to the notebook

- **Cross-reference previews.** The site already cites like a paper:
  "From Axiom A.3", "Leads to …", "Counts toward Problem 3.1". Hovering or
  focusing such a reference could show the cited statement in a small
  paper slip (label in small caps, first sentence, nothing else), the way
  a reader flips back in a paper. On phones, a tap goes to the statement
  as today; no popover.
- **Margin arrows for direction.** Not glyph arrows on links (§9), but
  the wording can carry the direction a paper uses: "(see §3 below)",
  "(Theorem 2.1 above)".
- **A skim line under the title**, like a paper's front matter: one
  sentence per field ("Status", "Now", "Contact"), each from FACTS.md.
  This is close to Distill's byline (see that note).
- Reader mode is not needed: the notebook is already quiet.

## What not to copy

The dense icon system after links, the fraktur and dropcap ornaments,
nested popup windows with title bars, the gear menu.

## Risks

- Hover previews must also open on keyboard focus and close on Escape,
  and must not steal focus. Screen readers should just follow the link.
- Do not add previews to every link; only statement-to-statement
  references, or the page becomes busy.
- A popover over a wide figure can cover the graph; position it away.
