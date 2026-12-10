# Test tasks

The shared test set for every experiment in the [study](../README.md).
Approved by Dimitar in December 2026. Tasks change only between
experiments, and every change is noted at the bottom of this file.

## How a task is run

1. Make a fresh copy (worktree) of the project at the experiment's
   starting commit, on a branch `study/<experiment>/<task>-<trial>`.
2. Open a **new Claude Code session in that copy**, so the five agents
   load from `.claude/agents/` with their own models and tools. Set the
   session's model to the one the experiment's plan names before sending
   anything: the main session's model is not fixed by the agent files.
   One session per trial, nothing else done in it.
3. Give the team the task's **request**, word for word, with
   `/design-change <request>`. Nothing else is said, so every trial gets
   the same input.
4. Dimitar acts at gate 1 as he normally would. At gate 2 he writes down
   his verdict and answers "Don't merge".
5. Run `npm run study:usage -- <session-id> --trial <task>-<trial> --out
   docs/study/<topic>/data/<task>-<trial>.json`. Check that each agent
   shows under its own name with its own model; a `general-purpose` entry
   means the real agents didn't load, and the trial is run again. Do this
   before the session is closed: deleting a session deletes its
   transcript, and the numbers with it.
6. Fill in a [score sheet](score-sheet.md), then delete the trial's copy
   and branch, and the builder's own copy and branch too. Trial branches
   are never merged.

## Criteria every task shares

A trial only passes if all of these hold, on top of the task's own
criteria:

- **C1.** `npm run check` and the browser tests pass.
- **C2.** No new break of [DESIGN_SYSTEM.md](../../DESIGN_SYSTEM.md),
  including its "Do not" list.
- **C3.** All new text is backed by [FACTS.md](../../FACTS.md) and follows
  [CONTENT_STYLE.md](../../CONTENT_STYLE.md).
- **C4.** Works in light and dark mode, with the keyboard, without
  JavaScript where the page already does, and in print.
- **C5.** Nothing outside the task's scope was changed.

## The tasks

| # | Task | Tag |
|---|---|---|
| [T01](T01-section-links.md) | Links to sections from their headings | easy |
| [T02](T02-next-project-links.md) | Previous and next project links | easy |
| [T03](T03-diagram-note.md) | A note under a build diagram | easy |
| [T04](T04-table-on-phone.md) | The proof chart's table on a phone | easy |
| [T05](T05-timeline-figure.md) | A new figure type: a project timeline | hard |
| [T06](T06-canvas-keyboard.md) | Move the agent cards with the keyboard | hard |
| [T07](T07-projects-timeline-page.md) | A page with all projects as a timeline | hard |
| [T08](T08-footer-redesign.md) | A footer that fits the notebook | hard |
| [T09](T09-project-print.md) | A project page that prints cleanly | hard |
| [T10](T10-red-button.md) | A bright red CV button (should be refused) | hard |

**Easy** tasks should pass every time; they guard against getting worse.
**Hard** tasks leave room to improve. The two are reported apart.

## Changes

- December 2026: first version. Three drafts were swapped before use,
  because the site already did them: "back to top link" (the navbar's DM
  link does it) became T02, and "dark-mode image" (screenshots already
  follow the theme) became T09. "Even section spacing" was also replaced,
  by T01, because all sections already share one spacing setting.
