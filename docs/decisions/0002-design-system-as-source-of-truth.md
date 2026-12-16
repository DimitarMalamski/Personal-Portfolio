# 0002. The design system is the source of truth

- **Status:** accepted
- **Date:** December 2026
- **Context:** the site will be updated for years, by Dimitar and by AI
  agents. Without written rules, every update drifts a little from the
  original concept, and nobody remembers why things are the way they are.
- **Decision:** the rules live in four documents: DESIGN_SYSTEM.md (look),
  FACTS.md (content), CONTENT_STYLE.md (writing) and WORKFLOW.md (process).
  Code follows them, and agents read them before changing anything. Later
  steps add a living style guide page (`/system`) and automated checks so
  drift is caught, not just discouraged.
- **Alternatives:** an agent framework (Claude Agent SDK, LangGraph) was
  considered for consistency, but agents do not create consistency on their
  own; they need a written system to follow. The framework stays an option
  for automating the review later.
- **Consequences:** every visual or content change starts by checking (and if
  needed updating) the documents. This takes a few minutes per change and
  keeps the site coherent.
