# Tisser: the agent workflow diagram

- **Link:** https://tisser.ai/ (section "From conversations to operations")
- **Seen:** December 2026
- **Technique:** a scroll-driven story. The section is about seven screens
  tall, but the diagram stays pinned in view while the page scrolls. The
  scroll position moves it through five steps (brief, orchestrator,
  specialists, makers, result). The view pans along a left-to-right tree;
  edges already reached are solid, edges still ahead are dotted and grey.
  Each node carries a small status tag, and a caption with progress dots
  names the current step ("Step 2 / 5").

## Why it works

- One idea per step: the reader never has to take in the whole tree at
  once.
- Solid versus dotted lines show "done" and "still to come" without any
  words.
- The caption and dots tell you where you are and how much is left, so
  the long scroll does not feel endless.

## How it would translate to the notebook

The §2 lemma graph (`LemmaGraph`), walked through in time order:

- Steps follow Dimitar's path: axioms (school, SoftUni, Fontys), then the
  lemmas and theorems by date, then the corollary.
- Not yet reached: faint pencil (`--graphite`, dashed). Reached: ink
  (`--pen`), drawn in with the same stroke animation as the hand marks.
- The caption reads like a proof step in small caps ("Step 3 of 6. 2025:
  Runway"), with the existing statement styles.
- Status tags become margin notes in the handwriting face, used sparingly.

## What not to copy

Their photos of people, the confetti finale, the colours and the product
wording. The finished-package card has no equivalent here.

## Risks

- **Time:** pinned scrolling makes the page longer. Recruiters must be able
  to see the whole graph at once and skip the story.
- **Reduced motion and phones:** show the finished graph, no pinning.
- **Without JavaScript:** the finished graph, as today.
- **Keyboard and screen readers:** the steps must also be reachable as
  plain content, in order, not only through scrolling.
