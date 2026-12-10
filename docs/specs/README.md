# Specs

One spec per design change, written by the design director (or a person)
before anything is built. Numbered in order: `0001-short-title.md`. A spec
is approved when Dimitar says so; the date goes in its status line.

| # | Change | Status |
|---|---|---|
| [0001](0001-open-problems-and-time-ordered-graph.md) | §3 becomes Open problems; the lemma graph is ordered by time | approved |
| [0002](0002-ux-round-1.md) | UX round 1: Figure 1 scroll frame, front matter, two-way highlight, previews | approved |
| [0003](0003-plates-and-wide-layout.md) | Project plates replace Figure 1 on the home page; wider page on big screens | approved |
| [0004](0004-project-pages-and-full-width.md) | A page for every project (screenshots, build diagram); home §2 shows only the plates; full-width layout | approved |
| [0005](0005-cover-and-proof-steps.md) | Project pages open with a cover (the rose draws itself), then the proof as numbered steps with evidence to open | approved |
| [0006](0006-open-problems-golden-spiral.md) | §3 Open problems gets a golden spiral figure: one Fibonacci square per semester, with "what is this curve?" | approved |
| [0007](0007-references-rows-and-paper-plane.md) | §4 References: four rows with drawn icons and a copy icon; a paper plane on the right opens the email | approved |
| [0008](0008-hero-big-name-and-path-graph.md) | The first screen: the name huge across the width, then his path as a scroll-drawn graph (Figure 0) | approved |
| [0009](0009-method-page-agent-canvas.md) | Appendix A, Method: the five agents as an interactive canvas (stage 1), at /how-its-made | approved |

## Template

```markdown
# 00NN. Title in plain words

- **Status:** draft | approved by Dimitar (Month D, YYYY) | built | dropped
- **Pages:** which pages and sections change
- **Inspiration:** links to docs/inspiration/ notes, if any

## Goal
One sentence, from the visitor's side.

## Design
What it looks like and how it behaves. Existing components and tokens it
uses (DESIGN_SYSTEM.md §5). A new component only if nothing fits, and why.

## States
- Laptop (1280px):
- Phone (375px):
- Light and dark:
- Reduced motion:
- Without JavaScript:
- Keyboard and screen reader:
- Print:

## Text
Every new or changed sentence, each fact with its FACTS.md entry.

## Acceptance criteria
What the visual critic checks, and which automatic checks must pass.

## Decisions for Dimitar
Each open question, with a recommendation.
```
