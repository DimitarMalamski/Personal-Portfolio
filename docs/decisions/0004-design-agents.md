# 0004. Five design agents with human gates

- **Status:** accepted
- **Date:** December 2026
- **Context:** Dimitar wants to change the site's design with AI help, keep
  it consistent for years, and learn how agent workflows are built. One
  general assistant doing everything tends to drift from the system and
  review its own work too kindly.
- **Decision:** five Claude Code subagents, each with one job and only the
  tools that job needs: an inspiration scout, a design director, a
  builder, a visual critic and a fact checker. The two reviewers are read
  only. A `/design-change` playbook connects them (orchestrator and
  workers, with an evaluate-and-fix loop of at most two rounds). Dimitar
  approves the spec before building and the result before merging.
- **Alternatives:**
  - One general agent: simpler, but it marks its own homework.
  - An agent framework (Claude Agent SDK, LangGraph): more control, but
    more code to maintain for a personal site. Claude Code subagents are
    plain Markdown files. The SDK stays a possible learning project.
  - No inspiration agent: references would be ad hoc and forgotten. The
    scout writes them down in `docs/inspiration/`, so they build up.
- **Consequences:** every design change leaves a spec and its references in
  the repo, which also explains later why things look the way they do.
  The agents are only as good as the documents they read, so when they
  make a mistake, the fix goes into their instructions or the docs.
