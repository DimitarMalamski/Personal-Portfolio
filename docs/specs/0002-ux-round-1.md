# 0002. UX round 1: easier to skim, easier to follow

- **Status:** approved (December 2026). Dimitar: "let's do all and see how
  it looks"; Figure 1 opens at the newest end.
- **Pages:** home (hero, §2), proof pages ("From …" and "Counts toward …"
  lines), `/system`
- **Inspiration:** [TimelineJS](../inspiration/knightlab-timelinejs.md),
  [NN/g on horizontal scrolling](../inspiration/nngroup-horizontal-scrolling.md),
  [scroll shadows](../inspiration/scroll-driven-shadows-progress.md),
  [Distill byline](../inspiration/distill-byline-and-margin-asides.md),
  [Gwern popups](../inspiration/gwern-popups-and-reader-mode.md),
  [Brittany Chiang index](../inspiration/brittany-chiang-sticky-index.md)

## Goal

A recruiter with 30 to 60 seconds sees the key facts at once and finds the
projects in Figure 1 without having to discover that it scrolls.

## Changes

1. **Figure 1 scroll frame.**
   - Opens scrolled to the newest end (projects and open problems first).
     Without JavaScript it starts at the left, as today.
   - Soft paper-coloured fades at the left and right edges, shown only
     where more content is hidden that way (tokens only).
   - Under the figure, small text controls: "earliest", "earlier",
     "later", "newest". Real buttons, reachable with Tab, smooth scrolling
     unless reduced motion. Hidden without JavaScript.
   - The frame is a named, focusable region, so arrow keys scroll it.
2. **Front matter under the hero**, like a paper's byline: three labelled
   fields in small caps over plain text, all from FACTS.md: Now
   (Software Engineering Intern at Keenfinity Group, Eindhoven), Studying
   (Bachelor of ICT at Fontys, graduation expected June 2028), Contact
   (email, LinkedIn, GitHub, as in §4). Quiet; the hero drawing stays the
   one bold thing.
3. **Two-way highlight between §2 and Figure 1.** Hovering or focusing a
   project statement lights its node (and what led to it) in Figure 1, and
   the other statements step back to `--graphite` (a colour token, so
   contrast stays AA). Hovering a node marks its statement. No motion
   beyond a colour change.
4. **Cross-reference previews.** "From Axiom A.3 (Fontys ICT)" and
   "Counts toward Problem 3.1 (graduation)" show the cited statement on a
   small paper slip on hover or focus, like flipping back in a paper.
   Without JavaScript, or on touch, they stay plain links.
5. **Not built:** a sticky section index. The navbar already marks the
   current section and shows reading progress.

Every new component is documented in DESIGN_SYSTEM.md §5 and shown on
`/system`.

## Acceptance criteria

- Figure 1 opens at the newest end at 1280 and 1024; fades appear only on
  the side with hidden content; the controls scroll it; arrow keys scroll
  the focused frame.
- Front matter readable in the first screen at 1280×800 and on a phone;
  every word matches FACTS.md.
- Highlight works with mouse and keyboard, both directions, in light and
  dark; no contrast below AA.
- Previews open on hover and focus, close on Escape and when focus leaves;
  screen readers get the cited text; nothing breaks without JavaScript.
- Reduced motion: no smooth scrolling, no animated fades.
- `npm run check` passes.
