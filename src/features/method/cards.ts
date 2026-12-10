import type { AgentFile } from "@/features/method/agentFiles";
import { NODES, type FlowNode } from "@/features/method/flow";

/** A card of Figure A.1: its place in the flow plus, for an agent, its file. */
export type Card = FlowNode & {
  model?: string;
  /** Its tools; `null`: every tool the session has. */
  tools?: string[] | null;
  /** Tools it may not use (the reviewers can't write). */
  without?: string[];
  /** The first sentence of its file's description. */
  job?: string;
};

export function buildCards(files: AgentFile[]): Card[] {
  return NODES.map((n) => {
    if (n.kind !== "agent") return n;
    const f = files.find((a) => a.name === n.agent);
    if (!f) throw new Error(`No file in .claude/agents/ for ${n.agent}`);
    const readOnly =
      f.tools !== null &&
      !f.tools.includes("Write") &&
      !f.tools.includes("Edit");
    return {
      ...n,
      model: f.model,
      tools: f.tools,
      without: readOnly ? ["Write", "Edit"] : undefined,
      job: f.job,
    };
  });
}
