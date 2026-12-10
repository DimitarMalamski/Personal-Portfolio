# Topic 3. Context: reading list

**Question:** does each agent get the right information, and not too much?

**Status:** not started. This page collects sources to read before the
research. Nothing here is a finding yet.

## To read

### Drew Breunig, "The state of context engineering" (October 2026)

<https://www.dbreunig.com/2026/10/24/the-state-of-context-engineering.html>

A write-up of a conference talk. It is an overview and opinion piece: the
author runs no experiments of his own. Use it as a map and cite the studies
it links, not the article itself.

What it offers us:

- **Four ways context goes wrong:** poisoning (a wrong fact that sticks),
  distraction (too much history), confusion (too many tools or details) and
  clash (instructions that contradict each other). These could become labels
  when we read trial transcripts.
- **Six fixes:** adding information, choosing the tools an agent gets,
  quarantine (a helper with a clean history), pruning, summarizing and moving
  notes out to files. Our five agents already use quarantine, so this gives a
  reason for our setup that we can test.
- **Two newer problems:** models resisting instructions that go against their
  training ("fighting the weights"), and models sticking with an old idea
  after it stops fitting ("context inertia").
- **A reset point of about 200K tokens.** The author calls this his own rule
  of thumb. Our usage script records the prompt size of every call, so we
  can check it on our own runs.

What it does not offer: a way to measure how good an agent's context is. We
would have to build that.

### Studies it links (not read yet)

Titles and links as the article gives them. Check each one before citing it.

| Study | Why it may matter |
| --- | --- |
| Camassa and Shiller, "Do as I Say, Not as I Do", [arXiv 2605.20382](https://arxiv.org/abs/2605.20382) | 13 models: do they follow written instructions or contradicting examples? Relevant to our agent files. |
| Cai and Ziakas, "Fork-and-Flush", [arXiv 2610.07447](https://arxiv.org/abs/2610.07447) | Forking and clearing context. |
| Tan et al., "Scaling Discovery Requires Forgetting", [arXiv 2610.20563](https://arxiv.org/abs/2610.20563) | Why long runs may need to forget. |
| Gemini 2.5 technical report | An agent getting worse past about 100K tokens. |
| METR task horizons | How long a task each model can finish. Also useful for topic 4 (Models). |

## Questions to test later

1. How big do the prompts of each agent get in the baseline trials?
2. Do trials go worse when the orchestrator's context grows large?
3. Which of the four failure types show up in our transcripts, and how often?
4. Does each agent read only the files it needs?
