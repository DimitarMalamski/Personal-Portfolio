# Topic 1. Measuring: research

**Question:** how do we measure the agents' quality, cost and time so that
two setups can be compared fairly?

**Date:** December 2026. Sources are listed at the end; every claim below
points to one.

## What the sources say

### 1. Start small, with real tasks

- Anthropic advises starting with about 20 to 50 simple tasks taken from
  real use and real failures, and starting early. Early changes tend to
  have big effects, and a small set is enough to see them [1].
- Their multi-agent research team started with about 20 queries that
  matched real use [2].

**For us:** about 10 to 20 design-change tasks that look like the changes
made to this site so far (specs 0001 to 0009 are the model).

### 2. Grade the result, not the path

- Checking for an exact order of tool calls is too strict: agents often
  find good ways the designer didn't think of. Grade what was produced [1].
- For agents that change files or data, judge the final state, not each
  step [2]. Anthropic's example: check that the booking exists in the
  database, not that the agent said it booked it [1].

**For us:** the outcome is the trial's branch. We run the checks on it,
look at its screenshots and read its spec. What the agents *said* they did
is not graded.

### 3. Three kinds of graders, each with a cost

| Grader | Good at | Weak at |
|---|---|---|
| Code (tests, checks) | Fast, cheap, same answer every time | Misses taste, can reject a correct answer done differently |
| AI judge | Open-ended work, scales | Can vary between runs, needs checking against people |
| Human | The reference everyone else is checked against | Slow, costly, doesn't scale |

This split is from [1]; [3] gives the same advice: automate what can be
automated, and grade with a different model than the one that did the work.

**For us:** this site already has strong code graders (lint, types, unit
tests including design-rule tests, browser and accessibility tests,
Lighthouse). Those cover a lot. The AI judge covers "did it follow the
spec" and "does it look right". Dimitar is the reference.

### 4. AI judges have known biases

The best-known study of AI judges [4] found:

- **Order:** judges often favour whichever answer is shown first. The
  strongest judge tested gave the same verdict after the two answers were
  swapped only 65% of the time.
- **Length:** weaker judges preferred an answer padded with repeated
  points over 90% of the time; the strongest one fell for it about 9% of
  the time.
- **Self-preference:** judges may favour answers like their own; the data
  was too small to be sure.
- **What helps:** judging both orders and only counting agreeing verdicts;
  giving examples; asking the judge to reason first; and giving it a
  reference answer, which cut one kind of error from 70% to 15%.
- **Agreement:** a strong judge and people agreed about 85% of the time,
  slightly more than people agreed with each other (about 81%).

Anthropic's research system used one judge call with a rubric (factual
accuracy, citation accuracy, completeness, source quality, tool
efficiency) that scored 0 to 1 plus a pass or fail. That matched people
best [2].

**For us:** the judge gets a yes/no rubric per task, sees both orders when
comparing, never sees which variant is the baseline, and uses a different
model from the agent being judged.

### 5. People still find what automation misses

Anthropic's human testers found problems the automatic grading missed, for
example agents picking low-quality sources over good ones [2]. They don't
trust a score until someone has read the details and some transcripts [1].

**For us:** Dimitar's gate-2 verdict is the ground truth, and he grades a
sample of trials blind to check the AI judge.

### 6. Run each task more than once

- The same agent can do different work on the same task, so each task
  needs several trials [1].
- Two ways to count [1]: **pass@k**, at least one of k trials passed, which
  matters when one good try is enough; and **pass^k**, all k passed, which
  matters when it must work every time. At 75% per trial, pass^3 is only
  about 42%.

**For us:** 3 trials per task. We report the average and pass^3, because
the agents should be reliable, not lucky.

### 7. Keep trials apart

Each trial must start clean. Leftover files or caches cause linked
failures or inflated scores. Anthropic once saw an agent read the git
history of earlier trials [1].

**For us:** every trial gets a fresh branch from the same commit. No trial
branch is merged, and trial branches are deleted once their data is saved.

### 8. Cost: tokens explain a lot

- In Anthropic's research system, the number of tokens used explained 80%
  of the difference in scores on one benchmark; tool calls and model choice
  explained most of the rest (95% together) [2].
- Agents used about 4 times the tokens of a chat, and multi-agent systems
  about 15 times. Multi-agent setups only pay off when the task is worth
  it [2].

**For us:** cost and quality must be reported side by side. A variant that
scores higher only because it used many more tokens is a different finding
from one that scores higher at the same cost.

### 9. Two kinds of test sets

- **Capability tests** ask what the agents can do, and should start with a
  low pass rate, so there is room to improve.
- **Regression tests** check that what worked still works, and should
  pass almost always. Capability tests that reach a high pass rate become
  regression tests [1].

**For us:** the test set mixes easy tasks (regression) and hard ones
(capability), tagged as such, and reported apart.

## What we can already measure

Checked in December 2026 against this computer's Claude Code data:

| Signal | Where | Checked |
|---|---|---|
| Tokens per call: input, output, cache writes, cache reads, thinking | Session transcripts (`.jsonl`), `usage` on every reply | Yes |
| Model that actually answered | Same, `model` field | Yes |
| Which agent did the work | Each sub-agent has its own transcript and a `.meta.json` with its agent type and model | Yes |
| Time | `timestamp` on every line | Yes |
| Checks | `npm run` scripts and the CI workflow ([CHECKS.md](../../CHECKS.md)) | Yes |
| Critic and fact-check findings | The reviewers' reports in the transcript | Yes, but not yet in a fixed format |
| Dimitar's verdict | Not recorded anywhere yet | No |

**A gap we found:** the five agents have been used about 26 times so
far (specs 0001 to 0008 and the reviews of PR #3), but never as
themselves. The sessions were not opened in the project folder, so Claude
Code didn't load `.claude/agents/`. Instead a general-purpose helper was
told to read the agent's file and act as it. That differs from the real
setup in two ways:

- **Model:** most of those runs used the session's model (Opus) instead of
  the one in the agent's file, so the fact-checker and scout ran on Opus,
  not Sonnet.
- **Tools:** a general-purpose helper can edit files, so the reviewers
  weren't read-only, though their instructions told them not to edit.

Those runs were also on different requests, with no fixed criteria. They
show roughly what the work costs, but they can't serve as a baseline. The
first experiment has to create one, with the real agents (see the run
rules in [tasks/](../tasks/README.md)).

## What this means for the method

1. Build a small fixed task set, approved by Dimitar.
2. Make the reviewers' reports and Dimitar's verdict easy to record (a
   fixed format), so they can be counted.
3. Write a small script that reads the transcripts and adds up tokens,
   cost and time per agent and per trial (done: `npm run study:usage`).
4. Run the baseline: every task, 3 trials, the current five agents.
5. Only then start topics 2 to 6.

The details are in [plan.md](plan.md).

## Limits of this study

- One site, one person judging. Results show what works *here*; they are
  not general truths about agents.
- Small numbers. With 10 to 20 tasks only big differences can be seen.
- The models change often. Every result names the model versions used,
  and old results may not hold for new models.

## Sources

1. M. Grace, J. Hadfield, R. Olivares, J. De Jonghe (Anthropic),
   *Demystifying evals for AI agents*, January 2026.
   <https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents>
2. Anthropic, *How we built our multi-agent research system*, June 2025.
   <https://www.anthropic.com/engineering/multi-agent-research-system>
3. Anthropic docs, *Define your success criteria*.
   <https://platform.claude.com/docs/en/test-and-evaluate/define-success>
4. L. Zheng et al., *Judging LLM-as-a-Judge with MT-Bench and Chatbot
   Arena*, NeurIPS 2023 Datasets and Benchmarks.
   <https://arxiv.org/abs/2306.05685>
