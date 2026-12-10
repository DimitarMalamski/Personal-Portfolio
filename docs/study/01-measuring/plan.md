# Topic 1. Measuring: plan

Follows the [shared method](../README.md#the-shared-method) and the
[research](research.md).

## Experiment 1: the baseline

**Goal:** the first real numbers for the current five agents: quality,
cost and time on a fixed set of tasks. Every later experiment is compared
to this one.

**Variant:** the agents exactly as they are in `.claude/agents/` at the
starting commit. Nothing is tuned first. The main session runs on Opus
5.5, the model Dimitar normally uses.

**Starting commit:** `3a2b770` on `redesign/drawn-by-math`.

**Status:** task list and trial count approved by Dimitar (December
2026). Step 2 and the test trial done; next the run.

### Step 1. The task set (approved)

Ten tasks, in [docs/study/tasks/](../tasks/): four **easy** ones that
should pass every time and six **hard** ones with room to improve. Each
has its exact request and its success criteria. T10 checks the other
direction: it asks for something that breaks the design system, and the
team should push back instead of building it.

### Step 2. Make results countable

- **Done:** a [score sheet](../tasks/score-sheet.md) per trial, with
  Dimitar's two gate decisions, every criterion met or not, and the fix
  rounds and review findings.
- **Done:** `npm run study:usage` (`scripts/study/usage.mjs`) reads a
  trial's session files and writes tokens, cost and time per agent. It
  reads only token counts, model names and timestamps, never the message
  text. Prices are in [prices.json](../prices.json), copied from
  Anthropic's price list with the date. Unit tested in
  `tests/unit/study-usage.test.ts`.
- **Already there:** the visual critic and fact-checker already report
  findings by level and give a verdict, so their files don't need to
  change (changing them would change the baseline).

### Step 3. The run

- 10 tasks × 3 trials = 30 trials, each on its own branch from the same
  commit.
- Dimitar approves gate 1 and gives the gate-2 verdict on each trial. That
  is about 60 short decisions, so the run is spread over several sessions.
- Before the full run: one test trial, to check that every number is
  recorded and none is empty or zero by mistake.
- Test trial, December 10, 2026 (T01, not counted): every agent showed
  under its own name and model, and the cost came out at $5.73 with 18
  minutes of agent work. It found two gaps in the run rules, both now
  fixed in the [tasks README](../tasks/README.md): the main session's
  model is whatever the new session starts with (Sonnet here), so it must
  be set on purpose; and the builder makes its own branch, which has to be
  deleted too.

### Step 4. Opus or Sonnet as the judge

Dimitar's choice: compare them instead of picking one.

- Both an Opus judge and a Sonnet judge grade every trial against the
  task's success criteria, with the same rubric and instructions.
- Dimitar grades 10 trials himself without seeing either judge's grades:
  one per task, picked at random.
- For each judge we report how often it agrees with Dimitar, how often it
  agrees with itself when run twice on the same trial, and what it costs.
- The judge that agrees with Dimitar more is used from topic 2 on. If both
  agree equally well, the cheaper one wins. If neither reaches about 80%,
  the rubric is rewritten first.
- A known risk: the builder runs on the session's model (Opus at the
  moment), so the Opus judge is grading its own model's work, which the
  sources warn against. This comparison shows whether that bias is real
  here.
- 10 checked trials can only show a big gap between the judges. If they
  come out close, Dimitar grades 10 more.

### What we will report

For the baseline, per task and in total:

- Pass rate, average and pass^3, easy and hard tasks reported apart.
- Dimitar's verdicts: how many accepted, accepted with fixes, rejected.
- Cost per trial and per agent, in tokens and in API-price dollars.
- Time per trial, with time waiting for Dimitar counted apart.
- Fix rounds, and the most common review findings.
- How well each judge agreed with Dimitar, and which one we keep.
- What went wrong, read from the transcripts.

### Decisions

- December 2026: Dimitar approved the task list (three drafts swapped for
  real changes, see [tasks/](../tasks/README.md#changes)) and 3 trials per
  task, and chose to compare Opus and Sonnet as judges.
- December 10, 2026: the main session runs on Opus for the baseline,
  because that is how Dimitar normally works. Whether Sonnet does as well
  for less is measured later, under topic 4 (Models).
