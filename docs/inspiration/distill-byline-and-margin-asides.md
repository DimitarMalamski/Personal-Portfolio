# Distill: front matter, margin asides and figure captions

- **Link:** https://distill.pub/2021/gnn-intro/ ("A Gentle Introduction
  to Graph Neural Networks")
- **Seen:** December 2026
- **Technique:** an online research article that keeps the paper's
  conventions and adds only what the screen allows.
  - A *byline strip* under the title: three small labelled columns
    (authors, affiliations, published date), in small grey caps over
    plain text. It reads in two seconds.
  - *Margin asides:* 13 short asides sit in a narrow column to the right
    of the text (about 150px wide), next to the sentence they explain.
  - *Citations* are bracketed numbers in the line, linked to a numbered
    reference list in an appendix at the end (which also holds the
    citation block and updates).
  - Over 40 figures, each with a caption sentence that states what to
    notice, not just what is shown. Many figures are interactive, but
    the caption makes sense without touching them.

## Why it works

- The byline answers "who, where, when" before the reader commits.
- Asides keep the main column short without hiding the detail.
- Captions that state the takeaway make every figure skimmable.

## How it would translate to the notebook

- **Front matter under the hero**, like Distill's byline: three or four
  labelled fields in 13px small caps over 15px text ("Now", "Based in",
  "Contact"), filled only from FACTS.md. It gives a recruiter the
  essentials in the first screen, below the drawing, without a card.
- **Captions that lead with the takeaway.** Figure 1's caption currently
  explains how to read the graph; it could open with one sentence saying
  what the graph shows (for example, where most results came from),
  then the reading instructions. [fact needed: the one-line takeaway
  Dimitar wants the figure to carry]
- The site's right-margin `MarginNote` is already the aside; Distill's
  lesson is that asides can hold real (small) content when they are
  typeset, not handwritten. Keep notes handwritten and decorative, as
  the design system says; any typeset aside must also exist in the text.

## What not to copy

Distill's colours, its sans-serif type, the authors' illustrations, the
appendix's BibTeX block.

## Risks

- A front-matter strip must not push the "View projects" button below
  the first screen on a laptop.
- Margin content disappears on phones; never put a fact only there.
