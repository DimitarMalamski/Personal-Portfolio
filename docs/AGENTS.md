# Agents

Five Claude Code agents help change the site's design. Each has one job,
its own instructions (`.claude/agents/`) and only the tools that job
needs. They follow the same documents people do, and Dimitar approves the
plan and the result.

## The team

| Agent | Job | Can change | Model |
|---|---|---|---|
| **inspiration-scout** | Finds reference sites and explains why they work | `docs/inspiration/` only | Sonnet |
| **design-director** | Turns a request into a spec that fits the system | `docs/specs/` only | Opus |
| **builder** | Builds an approved spec on its own branch | Code and docs, on its branch | Same as the session |
| **visual-critic** | Looks at screenshots and judges the result | Nothing (read only) | Opus |
| **fact-checker** | Checks every piece of text against FACTS.md | Nothing (read only) | Sonnet |

The reviewers can't edit anything on purpose: someone who can quietly fix
things is not a reviewer.

## How a change flows

```
request ─▶ inspiration-scout ─▶ design-director ─▶ ✋ Dimitar approves spec
             (optional)                                   │
                                                          ▼
       ✋ Dimitar merges ◀── visual-critic + fact-checker ◀── builder
                                  │  changes needed (max 2 rounds)  ▲
                                  └─────────────────────────────────┘
```

Start it in Claude Code with:

```
/design-change make the lemma graph tell the story in time order
```

or ask for one agent directly, for example "use the inspiration-scout to
find references for interactive timelines".

## Gates

- **Gate 1, the spec.** Nothing is built until Dimitar approves the spec.
- **Gate 2, the result.** Dimitar sees screenshots and both reviews, then
  decides about merging. Pushing and going live follow
  [WORKFLOW.md](WORKFLOW.md): only with his explicit OK.

## Where things are kept

| Folder | What |
|---|---|
| `.claude/agents/` | The five agents' instructions |
| `.claude/skills/design-change/` | The `/design-change` playbook |
| `docs/inspiration/` | Reference notes from the scout, kept and reused |
| `docs/specs/` | One spec per change, from the design director |
| `.shots/` | Review screenshots (`npm run shots`), not committed |

## Changing an agent

Edit its file in `.claude/agents/`, in its own branch and commit
(`chore(agents): ...`), like any other change. If an agent keeps making the
same mistake, fix its instructions or the document it reads, not the
output by hand each time.
