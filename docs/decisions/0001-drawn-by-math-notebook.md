# 0001. "Drawn by math": a school math notebook

- **Status:** accepted (October 2026)
- **Context:** the old site looked like a template and hid Dimitar's story.
  The redesign brief asked for an "art × math × code" concept.
- **Decision:** the site is a math paper written in a school notebook (light
  mode) and on a classroom blackboard (dark mode), with a Fourier hero.
- **Consequences:** the current rules live in
  [DESIGN_SYSTEM.md](../DESIGN_SYSTEM.md). The original plan below is kept
  as written, as the record of why.

---

## Original design plan

Written before restyling, following Anthropic's frontend-design skill:
plan → check against the brief → build → critique.

## Subject, audience, job

- **Subject:** a student whose path is drawing lessons + a mathematics high
  school → software. The real material of that story is a **school math
  notebook**: squared paper, ballpoint ink, a red margin line, and the
  classroom **blackboard**.
- **Audience:** recruiters and engineers, often with 30–60 seconds.
- **Primary job:** say who Dimitar is in one screen, then let the projects
  prove it.

## Color

| Token | Light: notebook | Dark: blackboard | Role |
|---|---|---|---|
| `--paper` | `#fbfbf8` paper white | `#1f2725` slate board | page background |
| `--ink` | `#1a2238` blue-black ink | `#ecefe9` chalk | text |
| `--graphite` | `#5d6472` pencil | `#a9b3ad` faded chalk | secondary text, axes |
| `--pen` | `#2a4bb0` ballpoint blue | `#8fb4ff` blue chalk | the hero drawing, links, the data that matters |
| `--margin` | `#c73a3a` margin red | `#ff8a80` red chalk | the margin line, focus rings; nothing else |
| `--grid` | pen at 10% | chalk at 6% | squared paper, only in the hero and the graph |

Text contrast on paper: ink 15.2, graphite 5.7, pen 7.4, margin 5.0 (light);
13.2 / 7.1 / 7.4 / 6.7 (dark). Chart pair (margin red dashed vs pen blue
solid) passes the dataviz validator in both modes: light `#c73a3a / #2a4bb0`,
dark `#e0645c / #5f8ae6` on `#1f2725`.

## Type

- **One family for everything typeset: STIX Two Text** (the brief asks for
  LaTeX-like type), in regular, italic and bold. No sans, no mono.
- **Caveat, a handwriting face, only for notes scribbled in the margin**
  (added later): a clearly separate role, the owner's hand in the notebook.
- **Notebook ink** (added later): mixed pen marks on key results
  (highlighter, red circle, red strike-through for something replaced, wavy
  underline), handwritten notes in the right margin, pen doodles in the left
  margin (art ∩ math Venn in §1, a curve heading to TU Delft in §3), and
  paper objects (a taped polaroid, a sticky note). Each draws itself once
  as it scrolls in; never under reduced motion. Fourier-series section
  dividers were tried and dropped as too repetitive.
- Labels use **small caps** (`font-variant-caps: all-small-caps`), as
  LaTeX's `\textsc` does, never tracked-out ALL CAPS.
- Scale (Bringhurst's classical scale): 13 · 15 · 19 (body) · 23 · 30 · 46 · 60.
- Body 19px, line-height 1.6, measure ≤ 66 characters.

## Layout

```
 hero = title page (centred, like \maketitle)

          ~ drawing traced by circles ~
               Dimitar Malamski
     I build software where art meets math.
   Software engineering student · Eindhoven
          [ View projects ]  [ CV ]

 body = notebook page (left-aligned)

  §1 │ Definition 1.1. ...
     │ Remark 1.2. ...
  §2 │ Theorems
     │ [ Figure 1: timeline graph ]
     │ Theorem 2.1 ...  Proof. ... ∎
     ^ red margin line; section numbers hang in the margin
```

- Text is left-aligned in one column. Section numbers hang outside it, left
  of the red margin line (on wide screens).
- No cards, boxes or shadows. Statements are separated by space and the
  LaTeX labels themselves. Figures get a caption below ("Figure 2. …").

## Principles

1. **One bold thing: the drawing.** Everything else stays quiet.
2. **Every structural mark means something:** § numbers, statement labels
   and ∎ come from the paper format; the margin line is the notebook.
3. **Plain words in full sentences:** no middle-dot meta strings, no arrows
   tacked onto links.

## Review against the brief and the skill

| Was | Why it had to change | Now |
|---|---|---|
| Warm cream + serif + terracotta | The skill's #1 generic tell; the colours came from a prototype, not the brief | Notebook and blackboard, taken from the story |
| Geist sans + STIX serif | Two families with no clear job split | STIX only, small caps for labels |
| ALL-CAPS labels (WORKING, LEMMAS) | Listed tell | Small caps |
| `A · B · C` meta strings, tech lists, footer | Listed tell | Sentences (`Internship at …, Sep 2026 – Feb 2027.`) |
| `↓` / `↗` on links and buttons | Listed tell | Plain underlined links |
| Rounded boxes for the Now note and the chart | SaaS-card kit | No boxes; LaTeX-style figure captions |
| Rose curves on every card | One accessory too many | Kept only on the graph, where the brief puts them |
| Graph paper in several places | Decoration | Only the hero (the page) and the graph (a real graph) |
| ~88-character lines | Over the 80 limit | ≤ 66 characters |

**Kept because the brief pins them down:** the Fourier hero, the tagline,
"Software engineering student · Eindhoven" (including its dot), the buttons
"View projects" and "CV", the §1–§4 paper structure, the serif LaTeX feel,
rose-curve fingerprints on the graph, the ∎ ending.
