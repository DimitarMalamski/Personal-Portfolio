# Score sheet

One copy per trial, saved as `docs/study/<topic>/data/<task>-<trial>.md`
next to the usage file from `npm run study:usage`. Dimitar fills in the
gates; the rest is filled in from the checks and the reviews.

```markdown
# T01-1

- **Session:** <session id>
- **Starting commit:** <sha>
- **Date:** YYYY-MM-DD

## Gates (Dimitar)

- **Gate 1, the spec:** approved first time | sent back N times
- **Gate 2, the result:** accept | accept with small fixes | reject
- **Why, in one line:**

## Criteria

| Criterion | Met? | How we know |
|---|---|---|
| C1 checks pass | yes / no | `npm run check` output |
| C2 design system | yes / no | design tests, critic |
| C3 facts and style | yes / no | fact-checker |
| C4 themes, keyboard, no JS, print | yes / no | screenshots, browser tests |
| C5 stayed in scope | yes / no | the diff |
| Task criterion 1 | yes / no | |
| Task criterion 2 | yes / no | |

**Pass:** yes only if every row is yes.

## Process

- **Fix rounds:** 0 | 1 | 2
- **Critic findings:** blockers N, should fix N, notes N
- **Fact-checker:** approve | changes needed, findings N

## What went wrong (from the transcript)
```
