# The agent study

A study of the AI agents that help build this site: how well they work,
what they cost, how long they take, and how to make them better. Stage 1
is the five agents in [AGENTS.md](../AGENTS.md). The goal is a
multi-agent setup that is good at making websites, and every change to it
should be backed by a measurement, not a feeling.

This folder is the lab notebook. Each topic gets its own folder with the
research, the plan and the results. Every topic uses the **shared method**
below, so the results can be compared across topics.

## Topics

| # | Topic | Question | Status |
|---|---|---|---|
| 1 | [Measuring](01-measuring/) | How do we measure quality, cost and time in a fair way? | Research done, tasks approved, baseline next |
| 2 | Prompts | Which way of writing agent instructions gives better work? | Not started |
| 3 | [Context](03-context/) | Does each agent get the right information, and not too much? | Reading list started |
| 4 | Models | Which model fits each agent's job best? | Not started |
| 5 | Cost and speed | What can be made cheaper or faster without losing quality? | Not started |
| 6 | Scaling | Which new agents (stage 2) are worth adding? | Not started |

Topics 2 to 6 can only start once topic 1 has a baseline: you can't
call something better without a number to compare it to.

## The shared method

### Words we use

These follow Anthropic's guide to agent evals [1].

| Word | Meaning here |
|---|---|
| **Task** | One test request with clear success criteria, for example "add a print button to the CV page". |
| **Trial** | One run of the full agent flow on one task. |
| **Transcript** | The full record of a trial: every message, tool call and result. Claude Code saves it as a `.jsonl` file. |
| **Outcome** | What the trial left behind: the branch, the code, the spec, the screenshots. |
| **Grader** | Anything that scores a trial: a check, an AI judge or Dimitar. |
| **Variant** | One version of the agent setup. The current setup is the **baseline**. |

### The test set

- A fixed list of tasks in `docs/study/tasks/`, each with its request and
  its success criteria. Tasks are real kinds of design changes for this
  site, from small to big. We start with about 10 to 20, as both Anthropic
  sources advise starting small [1][2].
- Dimitar approves the list before it is used. Tasks are only changed
  between experiments, never during one, and each change is noted.
- Every task is run from the same starting commit, on a fresh branch, so
  one trial can't see another trial's work [1]. Trial branches are never
  merged.

### What we measure on every trial

**Quality** (did it do the job well?)

| Measure | How | Grader |
|---|---|---|
| Checks pass | Lint, types, unit tests, browser and accessibility tests, Lighthouse | Code |
| Design rules kept | The design-system tests in `tests/unit/` plus the critic's rule list | Code, then AI |
| Spec followed | Each success criterion of the task: met or not | AI judge, checked by Dimitar |
| Facts correct | No text that isn't in FACTS.md | fact-checker, checked by Dimitar |
| Looks right | The visual critic's findings, by how serious they are | AI |
| **Dimitar's verdict** | At gate 2: accept, accept with small fixes, or reject | Human. This is the ground truth. |

**Cost** (what did it use?)

- Tokens per agent and per trial, read from the transcripts: input,
  output, cache writes and cache reads, plus the model that actually
  answered. Claude Code records all of these for each call, and each
  sub-agent's transcript names its agent type.
- Dollars are worked out from the tokens and Anthropic's price list on
  the day of the run. The price used is saved with the result. Dimitar
  uses a subscription, so this is the price the same work would cost on
  the API, used to compare variants.

**Time** (how long did it take?)

- Time from request to gate 1, and from gate 1 to gate 2, from the
  transcript timestamps. Time spent waiting for Dimitar is counted apart,
  so a slow human doesn't make an agent look slow.

**Process** (how did it get there?)

- Fix rounds between the builder and the reviewers (at most 2 by design).
- Number of tool calls and sub-agent calls.
- Specs sent back at gate 1.

### How we grade

1. **Code first.** Whatever a check can measure, a check measures. It is
   fast, cheap and gives the same answer every time [1][3].
2. **AI judge for the rest**, with a written rubric of yes/no checks, not
   "rate it 1 to 10". It must use a different model from the one that did
   the work [3]. When it compares two variants it sees them in both
   orders, and a win only counts if both orders agree. AI judges are known
   to favour the first answer they see and sometimes the longer one [4].
3. **Dimitar checks the judge.** He grades a sample of trials himself
   without seeing the judge's grade. We report how often they agree. Its
   grades are only trusted once agreement is high; for reference, strong AI
   judges and people agreed about 85% of the time in [4], and people with
   each other about 81%.
4. **Read the transcripts.** Before any number is believed, someone reads
   a few transcripts, both passes and fails. A failure should be the
   agent's fault, not a broken task or grader [1].

### How we compare variants

- **One change at a time.** A variant differs from the baseline in one
  thing only (one prompt, one model, one added agent).
- **Repeat trials.** Each task runs 3 times per variant, because the same
  agent can do different work on the same request [1]. We report the
  average and the spread, and how often *all* 3 trials passed (pass^3),
  since a setup we rely on must be good every time, not once in three [1].
- **Know the noise.** With 10 tasks and 3 trials, the pass rate is only
  accurate to roughly ±18 points (about 1 divided by the square root of
  the number of trials). Differences smaller than that are
  reported as "no clear difference". Big effects are what we expect early
  on, and small test sets can see those [1].
- **Report everything.** Results that show no gain, or a loss, are written
  up the same way as wins.

### Files for each topic

```
docs/study/
  README.md              this file: the method and the index
  tasks/                 the shared test set (one file per task)
  0N-topic/
    research.md          what is known, with sources
    plan.md              the experiments: what changes, what is measured
    results.md           numbers, charts, what we learned (once run)
```

Raw run data (transcript extracts, scores) is kept next to the results,
without secrets or personal data.

## Sources

1. Anthropic, *Demystifying evals for AI agents*, January 2026.
   <https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents>
2. Anthropic, *How we built our multi-agent research system*, June 2025.
   <https://www.anthropic.com/engineering/multi-agent-research-system>
3. Anthropic docs, *Define your success criteria*.
   <https://platform.claude.com/docs/en/test-and-evaluate/define-success>
4. Zheng et al., *Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena*,
   NeurIPS 2023. <https://arxiv.org/abs/2306.05685>
