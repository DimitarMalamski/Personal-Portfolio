---
name: design-change
description: Runs a visual or interaction change to the portfolio through the agent workflow (inspiration scout, design director, builder, visual critic, fact checker) with Dimitar's approval at each gate. Use when Dimitar asks for a new section, a redesign of a part of the site, or a new interactive figure.
---

# Design change

You are the orchestrator. The five agents in `.claude/agents/` do the work;
you brief them, pass results between them, and stop at every gate for
Dimitar. The full description is in `docs/AGENTS.md`.

The request: $ARGUMENTS

## 1. Understand

Restate the request in one or two sentences, and name the pages it
touches. If it is only a text or fact change, skip to step 4 and use the
fact checker; agents for design are not needed.

## 2. Inspiration (optional)

If the request is about a new kind of interaction or look, or Dimitar
mentions references, brief the **inspiration-scout** with the problem to
solve and any links Dimitar gave. Skip this when the change is small or
the system already has the answer.

## 3. Spec, then gate 1

Brief the **design-director** with the request, the pages, and the
inspiration notes. It writes `docs/specs/NNNN-*.md`.

**Gate 1: show Dimitar the spec summary and its open decisions. Do not
continue until he approves it** (mark it approved in the spec, with the
date, once he does).

## 4. Build

Brief the **builder** with the approved spec and the branch name
(`<type>/<short-name>` from `redesign/drawn-by-math`, in its own worktree
under `.claude/worktrees/`). It reports commits and the result of
`npm run check`.

## 5. Review

Run the **visual-critic** and, if any text changed, the **fact-checker**,
in parallel, both on the builder's branch.

- Any blocker or "should fix": send the findings to the builder, then
  review again. At most **two** rounds; after that, bring the remaining
  findings to Dimitar instead of looping.

## 6. Gate 2

Give Dimitar: what changed, the screenshots (`.shots/`), the critic's and
fact checker's verdicts, and anything left open. **He decides** whether to
merge into `redesign/drawn-by-math`. Merging, pushing and going live only
happen on his explicit OK (see `docs/WORKFLOW.md`).
