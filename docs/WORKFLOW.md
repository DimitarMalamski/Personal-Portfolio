# Workflow

How changes get from an idea to the live site at dimitarmalamski.com.

## Branches

| Branch | Purpose | Rules |
|---|---|---|
| `main` | What is live. Vercel deploys it. | Only receives finished, reviewed work. Never commit to it directly. |
| `redesign/drawn-by-math` | Integration branch for the current redesign, until it goes live. | Receives feature branches once they are reviewed. Merged into `main` when the redesign is approved. |
| `<type>/<short-name>` | One branch per change, created from the integration branch (or from `main` once the redesign is live). | Small and focused: one feature, fix or document. Delete after merging. |

Branch types match the commit types below, for example `docs/design-system`,
`feat/time-ordered-graph`, `fix/chart-label-overlap`, `content/blooms-and-bakes`.

AI sessions work in their own git worktree (under `.claude/worktrees/`), so
two sessions never edit the same files at the same time.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<optional scope>): <what changed, in the imperative>

<optional body: why, and anything a reviewer should know>
```

| Type | For |
|---|---|
| `feat` | New visible behaviour or section |
| `fix` | Something that was broken or wrong |
| `content` | Text or data changes only (projects, facts, labels) |
| `style` | Visual change without new behaviour (spacing, colours, type) |
| `refactor` | Code change with no visible difference |
| `docs` | Documentation in `docs/` or comments |
| `test` | Tests and checks |
| `chore` | Tooling, dependencies, configuration |

Scopes are optional and name the area: `hero`, `graph`, `theorems`,
`proofs`, `tokens`, `a11y`, `seo`, `facts`.

Examples: `feat(graph): order columns by time`,
`content(facts): add Blooms & Bakes Boutique`,
`fix(a11y): keep focus ring visible on lemma nodes`.

One commit = one logical change. A content fix and a layout change are two
commits.

## The life of a change

1. **Branch** from the integration branch.
2. **Check the docs first**: content must be in [FACTS.md](FACTS.md); the
   look must follow [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md). If the change needs a
   new fact, rule or component, update the document in the same branch,
   in its own `docs` commit.
3. **Build** in small commits.
4. **Check** before asking for review: `npm run check` passes (see
   [CHECKS.md](CHECKS.md)), and the rest of the checklist in
   [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md#review-checklist) holds. After an
   intended visual change, update the visual baselines.
   On GitHub, every part of the Checks workflow shows a green tick.
5. **Review**: Dimitar looks at it and approves.
6. **Merge** into the integration branch (fast-forward when possible), then
   delete the branch.

## Going live

- Only Dimitar decides when something goes live.
- Nothing is pushed to GitHub or deployed without his explicit OK.
- Before going live: the CV in `public/` is the current one, every link
  works, the Checks workflow is green, and the review checklist passes on
  the production build (`npm run build && npm start`).

## Recording decisions

Big decisions (a new section, dropping a feature, a new font or colour, a
change to the workflow) get a short record in [decisions/](decisions/), using
the template there. Small ones are explained in the commit message.
