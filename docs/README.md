# Documentation

The site is a portfolio written like a math paper in a school notebook
("Drawn by math"). These documents keep it consistent as it changes over
time. Read them before changing anything, whether you are Dimitar, a
collaborator or an AI agent.

| Document | Answers | Change it when |
|---|---|---|
| [ARCHITECTURE.md](ARCHITECTURE.md) | How is the code built and how do its parts fit together? Folders, pages, server and browser, styling, checks, recipes. | The structure, a route or a check changes. |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | How does it look and behave? Tokens, type, layout, components, motion, accessibility. Shown live at `/system`. | A visual rule or component changes. |
| [FACTS.md](FACTS.md) | What is true about Dimitar and his work? The only source for content. | Dimitar confirms a new or corrected fact. |
| [CONTENT_STYLE.md](CONTENT_STYLE.md) | How is text written? Voice, statement labels, hand marks. | A writing rule changes. |
| [CHECKS.md](CHECKS.md) | Which rules are checked automatically, and how to run the checks. | A check is added or changed. |
| [WORKFLOW.md](WORKFLOW.md) | How do changes get made? Branches, commits, review, release. | The process changes. |
| [AGENTS.md](AGENTS.md) | Which AI agents help with design changes, and how a change flows through them. | An agent or the flow changes. |
| [specs/](specs/) | What exactly is being built, one spec per design change. | A design change starts. |
| [inspiration/](inspiration/) | Reference sites and why they work. | A useful reference is found. |
| [decisions/](decisions/) | Why is it this way? One short record per big decision. | A big decision is made or reversed. |
| [reviews/](reviews/) | What did a code review find, and what was fixed? | A review is done. |
| [study/](study/) | How well do the AI agents work, and how do we make them better? The method, research and results. | An experiment is planned or run. |

## Order of authority

When documents disagree, the higher one wins, and the lower one gets fixed:

1. **FACTS.md**: nothing goes on the site unless it is listed there.
2. **DESIGN_SYSTEM.md**: how it looks.
3. **CONTENT_STYLE.md**: how it is written.
4. The code.

A decision record explains *why* a rule exists; the rule itself lives in one
of the documents above.
