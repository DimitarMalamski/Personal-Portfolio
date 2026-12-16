import { describe, expect, it } from "vitest";
import { readAgentFiles, toAgentFile } from "@/features/method/agentFiles";
import { buildCards } from "@/features/method/cards";
import {
  EDGES,
  NODES,
  W,
  H,
  CARD_H,
  startPositions,
  wire,
} from "@/features/method/flow";

/*
 * Figure A.1 must show the agents as they really are: one card for every
 * file in .claude/agents/, with its tools and model from that file.
 */

describe("the agents figure", () => {
  const files = readAgentFiles();
  const cards = buildCards(files);

  it("has a card for every agent file, and no other agents", () => {
    const onCanvas = NODES.filter((n) => n.kind === "agent")
      .map((n) => n.agent)
      .sort();
    expect(onCanvas).toEqual(files.map((f) => f.name).sort());
  });

  it("takes tools and models from the files", () => {
    for (const f of files) {
      const c = cards.find((c) => c.agent === f.name)!;
      expect(c.tools).toEqual(f.tools);
      expect(c.model).toBe(f.model);
    }
  });

  it("marks the reviewers read only", () => {
    for (const id of ["critic", "facts"]) {
      const c = cards.find((c) => c.id === id)!;
      expect(c.tools).not.toContain("Write");
      expect(c.tools).not.toContain("Edit");
      expect(c.without).toEqual(["Write", "Edit"]);
    }
  });

  it("keeps every card inside the figure and every wire between cards", () => {
    for (const n of NODES) {
      expect(n.x).toBeGreaterThanOrEqual(0);
      expect(n.x + n.w).toBeLessThanOrEqual(W);
      expect(n.y + CARD_H).toBeLessThanOrEqual(H - 40);
    }
    const ids = new Set(NODES.map((n) => n.id));
    for (const e of EDGES) {
      expect(ids.has(e.from) && ids.has(e.to)).toBe(true);
      expect(wire(e, startPositions()).d).toMatch(/^M[\d.]+ [\d.]+ C/);
    }
  });

  it("reads frontmatter with or without tools", () => {
    const f = toAgentFile(
      "---\r\nname: x\r\ndescription: Does one thing. Then more.\r\nmodel: opus\r\n---\r\nbody",
    );
    expect(f).toEqual({
      name: "x",
      job: "Does one thing.",
      tools: null,
      model: "opus",
    });
  });
});
