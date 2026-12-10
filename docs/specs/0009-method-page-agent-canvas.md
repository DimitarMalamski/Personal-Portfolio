# 0009. Appendix A, Method: the agents as an interactive canvas

- **Status:** approved by Dimitar (December 9, 2026), from the mockup:
  "I like this one, but why not stretch it", "yes, this is cool, you see
  we need to mention that this is stage one", then "/how-its-made sounds
  cooler. Link it to the footer now".
- **Pages:** a new page `/how-its-made`; a link to it in the footer and on
  `/system`; `docs/DESIGN_SYSTEM.md`; `docs/FACTS.md`.
- **Mockup:** style A ("Canvas"), stretched version:
  `C:\Users\Lenovo\AppData\Local\Temp\claude\s\736069203904\scratchpad\mock\agents-diagram-approved.html`
  (a sketch; rewrite it properly).

## Goal

Show how the site is made: five AI agents, each with one job and only the
tools it needs, and Dimitar's two approvals. It is also where Dimitar shows
what he knows about agent architectures, so it must be accurate, and it is
**stage 1**: he plans to grow it into a multi-agent architecture that is
good at making websites, and each new stage is added to this page.

## Design

### 1. The page

- Route `/how-its-made`, title "Appendix A. Method", in the notebook layout
  (margin line, paper, the navbar and footer as on project pages).
- Kicker "Appendix A", `h1` "Method", then a lead paragraph (the text of
  the mockup).
- A stage line right under the title: "Stage 1, December 2026" in
  `--graphite`, with a hand note in `--margin`: "more agents to come".
- **Remark A.1 (stage 1).** "This is the first stage. I plan to grow it,
  stage by stage, into a multi-agent architecture that is good at making
  websites; each new stage will be added here." Nothing about future
  agents beyond that, until Dimitar confirms them.

### 2. Figure A.1, the canvas

As in mockup style A:

- Cards on the graph paper, joined by pen-blue wires (cubic curves between
  ports). Agent cards: icon, name, model, one-line job. Gate cards (red
  border): "I approve the spec" (gate 1), "I merge" (gate 2). The scout's
  card and its wires are dashed (optional); the fix loop is a dashed
  `--margin` wire labelled "changes needed (max 2 rounds)".
- Full width of the page (up to the wide layout's maximum), scaled to fit;
  never scrolls sideways.
- **Click (or Enter on) a card**: a details card opens beside it (job,
  tools as chips, tools it may not use struck through, what it can change,
  model). Esc, ×, or a click on empty canvas closes it.
- **Drag** a card to move it; the wires follow. Positions are not saved.
- **▶ Run a change**: a red dot travels the wires step by step while a log
  under the canvas prints each step, including one round of the fix loop,
  ending "done. Going live is a separate decision." A reset link clears it.
  The run is labelled "an example run", since it is not a real log.

### 3. Where the content comes from

The canvas is built from the agents' own files when the page is built:
name, description, tools and model come from the frontmatter of
`.claude/agents/*.md`, so the figure cannot drift from the real setup. The
layout (positions, wires, gates) and the one-line jobs live in
`src/features/method/`.

### 4. Phones, keyboard, no JavaScript, reduced motion

- Below `xl` (phones, tablets, small laptops, where the canvas would make
  its text too small): the cards stack top to bottom in the flow's order,
  wires run down between them, the fix loop is a dashed line back up from
  the reviewers to the builder; no dragging.
- Cards are buttons in a sensible tab order; the details card is announced
  (`aria-live`).
- Without JavaScript: the static figure, and the details of every card as
  a list under it. Reduced motion: the run shows every step at once, no
  travelling dot.

### 5. Links

- Footer: "How this site is made" → `/how-its-made`.
- `/system`: one line in its intro pointing to `/how-its-made`.
- In the sitemap.

## Checks

- Automatic: the page joins the route list (axe in both themes, pages
  checks, no sideways scroll), a visual baseline for `/how-its-made` on laptop
  and phone, and a unit test that the figure lists exactly the agents in
  `.claude/agents/` with their tools and models.
- Visual critic: laptop and phone, light and dark; the canvas fills the
  width without overlaps; the details card never covers the card it
  belongs to.
- Fact checker: every sentence matches `docs/AGENTS.md`, the agent files
  and FACTS.md (stage 1 and the plan to grow it).

## Decisions (made by Dimitar)

1. **The route:** `/how-its-made`.
2. **Links:** only the footer for now (and `/system`); a home-page teaser
   can come with stage 2.
