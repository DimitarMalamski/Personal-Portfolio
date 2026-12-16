# Decision records

One short file per big decision, numbered in order: `0002-short-title.md`.
Records are never deleted. If a decision is reversed, write a new record and
set the old one's status to "replaced by 00NN".

| # | Decision | Status |
|---|---|---|
| [0001](0001-drawn-by-math-notebook.md) | "Drawn by math": a school math notebook | accepted |
| [0002](0002-design-system-as-source-of-truth.md) | The design system is the source of truth | accepted |
| [0003](0003-automatic-checks.md) | Automatic checks on every change | accepted |
| [0004](0004-design-agents.md) | Five design agents with human gates | accepted |
| [0005](0005-feature-folders.md) | One folder per part of the site | accepted |

## Template

```markdown
# 00NN. Title in plain words

- **Status:** proposed | accepted | replaced by 00NN
- **Date:** Month YYYY
- **Context:** what problem or question led to this.
- **Decision:** what we chose, in one or two sentences.
- **Alternatives:** what else was considered, and why not.
- **Consequences:** what changes because of it, including any downsides.
```
