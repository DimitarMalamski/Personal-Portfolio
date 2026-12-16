# Brittany Chiang: sticky index and "dim the others" list

- **Link:** https://brittanychiang.com/
- **Seen:** December 2026
- **Technique:** a two-column developer portfolio, widely copied.
  - On large screens the left column (name, role, one-line summary, a
    three-link section index, social links) is `sticky` at the top while
    the right column scrolls. Below the large breakpoint it is a normal
    block at the top and the index is hidden.
  - The index is labelled "In-page jump links". Each entry is a short
    horizontal line plus the section name; the current section's line is
    longer and brighter, and hover or keyboard focus does the same.
  - The experience list is a group: hovering one entry fades all the
    other entries to half opacity, and the hovered one stays full. The
    whole entry is clickable through an invisible box stretched from its
    title link (one real link per entry, so one tab stop).
  - A soft spotlight gradient follows the mouse on large screens.
  - "View Full Project Archive" leads to a plain table of everything.

## Why it works

- The index shows where you are and how much is left, without a progress
  bar.
- Dimming the others turns a list into a focus: you read one entry, the
  rest wait.
- One link per entry keeps keyboard navigation short.
- The archive lets the home page stay short: it shows a selection.

## How it would translate to the notebook

- **Section index in the margin:** the existing `Navbar` already has an
  active-section marker. The idea to borrow is the *line that grows*: the
  hanging § number of the current section could get a short pen
  underline in the margin. Small, and it uses marks the paper already has.
- **Dim the others in §2:** hovering or focusing one theorem lowers the
  other statements to `--graphite`, the way `GraphHighlight` already
  lights up what led to a node. The two could be linked: hovering a
  statement lights its node in Figure 1, and the reverse.
- **One link per statement**: the theorem's label links to its proof
  page, and the clickable area covers the statement.
- An "all results" table is a possible later page, not needed now.

## What not to copy

The dark navy palette, the spotlight gradient, the ALL CAPS tracked nav
labels (§9 forbids them), the rounded hover cards with shadows, the tech
tag pills.

## Risks

- Dimming must not drop text below 4.5:1: use the `--graphite` token
  (5.7 / 7.1), never opacity.
- With reduced motion, the change happens without a transition.
- On touch screens there is no hover; nothing may depend on it.
