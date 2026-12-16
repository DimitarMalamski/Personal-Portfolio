import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

/*
 * Reads the agents' own definition files (.claude/agents/*.md) when the
 * page is built, so Figure A.1 always shows the real setup: each agent's
 * name, description, tools and model come from its frontmatter.
 */

export type AgentFile = {
  /** The file's `name`, e.g. "visual-critic". */
  name: string;
  /** The first sentence of its description. */
  job: string;
  /** Its tools; `null` when the file lists none (it gets every tool). */
  tools: string[] | null;
  /** "opus", "sonnet" or "inherit". */
  model: string;
};

const DIR = path.join(process.cwd(), ".claude", "agents");

/** The `key: value` lines between the two `---` lines at the top. */
function parseFrontmatter(text: string): Record<string, string> {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  const fields: Record<string, string> = {};
  for (const line of m?.[1].split(/\r?\n/) ?? []) {
    const i = line.indexOf(":");
    if (i > 0) fields[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return fields;
}

export function toAgentFile(text: string): AgentFile {
  const f = parseFrontmatter(text);
  const description = f.description ?? "";
  return {
    name: f.name ?? "",
    job: /^.*?\.(?=\s|$)/.exec(description)?.[0] ?? description,
    tools: f.tools ? f.tools.split(",").map((t) => t.trim()) : null,
    model: f.model ?? "inherit",
  };
}

export function readAgentFiles(): AgentFile[] {
  return readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => toAgentFile(readFileSync(path.join(DIR, f), "utf8")));
}
