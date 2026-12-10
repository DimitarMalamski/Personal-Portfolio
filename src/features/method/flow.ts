/*
 * Figure A.1 (spec 0009): how a design change flows through the five
 * agents and Dimitar's two approvals. Positions, wires and the example run
 * live here, in the figure's own units (W × H); the agents' names, tools
 * and models come from their files (agentFiles.ts). Pure data and
 * geometry, so it can be tested and drawn on the server.
 */

export const W = 1120;
export const H = 670;
export const CARD_H = 118;

type NodeKind = "request" | "agent" | "gate";

export type FlowNode = {
  id: string;
  kind: NodeKind;
  /** For agents: the `name` in its file in .claude/agents/. */
  agent?: string;
  title: string;
  /** The line on the card. */
  line: string;
  /** Under the title in the details card. */
  role: string;
  /** For agents: what it may change (docs/AGENTS.md). */
  canChange?: string;
  /** For the request and the gates: extra rows in the details card. */
  rows?: [string, string][];
  optional?: boolean;
  gate?: 1 | 2;
  x: number;
  y: number;
  w: number;
};

export const NODES: FlowNode[] = [
  {
    id: "request",
    kind: "request",
    title: "Request",
    line: "/design-change …",
    role: "Where every change starts",
    rows: [
      ["Who", "Me, typed in Claude Code"],
      ["Example", "“make the hero a big name and a graph of my path”"],
    ],
    x: 20,
    y: 150,
    w: 190,
  },
  {
    id: "scout",
    kind: "agent",
    agent: "inspiration-scout",
    title: "Inspiration scout",
    line: "Finds reference sites and writes down why they work.",
    role: "Optional first step",
    canChange: "Only its notes in docs/inspiration/",
    optional: true,
    x: 270,
    y: 24,
    w: 210,
  },
  {
    id: "director",
    kind: "agent",
    agent: "design-director",
    title: "Design director",
    line: "Turns the request into a spec that fits the design system.",
    role: "Plans, never codes",
    canChange: "Only the specs in docs/specs/",
    x: 520,
    y: 150,
    w: 210,
  },
  {
    id: "gate1",
    kind: "gate",
    gate: 1,
    title: "I approve the spec",
    line: "Nothing is built before this.",
    role: "Gate 1",
    rows: [
      ["Who", "Me"],
      ["Why", "A spec is cheap to change; code is not."],
    ],
    x: 880,
    y: 150,
    w: 210,
  },
  {
    id: "builder",
    kind: "agent",
    agent: "builder",
    title: "Builder",
    line: "Builds the spec on its own branch, in small commits.",
    role: "The only agent that writes code",
    canChange: "Code and docs, on its own branch",
    x: 880,
    y: 400,
    w: 210,
  },
  {
    id: "critic",
    kind: "agent",
    agent: "visual-critic",
    title: "Visual critic",
    line: "Judges screenshots on laptop and phone, light and dark.",
    role: "Reviewer, read only",
    canChange: "Nothing",
    x: 520,
    y: 320,
    w: 210,
  },
  {
    id: "facts",
    kind: "agent",
    agent: "fact-checker",
    title: "Fact checker",
    line: "Checks every sentence against the facts.",
    role: "Reviewer, read only",
    canChange: "Nothing",
    x: 520,
    y: 470,
    w: 210,
  },
  {
    id: "gate2",
    kind: "gate",
    gate: 2,
    title: "I merge",
    line: "After both reviews and the screenshots.",
    role: "Gate 2",
    rows: [
      ["Who", "Me"],
      ["Then", "Pushing and going live only with my explicit OK."],
    ],
    x: 180,
    y: 395,
    w: 190,
  },
];

type Side = "l" | "r" | "t" | "b";

export type FlowEdge = {
  id: string;
  from: string;
  to: string;
  out: Side;
  in: Side;
  kind?: "optional" | "loop";
  label?: string;
};

export const EDGES: FlowEdge[] = [
  {
    id: "request-scout",
    from: "request",
    to: "scout",
    out: "t",
    in: "l",
    kind: "optional",
    label: "optional",
  },
  { id: "scout-director", from: "scout", to: "director", out: "r", in: "l" },
  {
    id: "request-director",
    from: "request",
    to: "director",
    out: "r",
    in: "l",
    kind: "optional",
    label: "or straight to the spec",
  },
  { id: "director-gate1", from: "director", to: "gate1", out: "r", in: "l" },
  { id: "gate1-builder", from: "gate1", to: "builder", out: "b", in: "t" },
  { id: "builder-critic", from: "builder", to: "critic", out: "l", in: "r" },
  { id: "builder-facts", from: "builder", to: "facts", out: "l", in: "r" },
  { id: "critic-gate2", from: "critic", to: "gate2", out: "l", in: "r" },
  { id: "facts-gate2", from: "facts", to: "gate2", out: "l", in: "r" },
  {
    id: "loop",
    from: "facts",
    to: "builder",
    out: "b",
    in: "b",
    kind: "loop",
    label: "changes needed (max 2 rounds)",
  },
];

export type Point = { x: number; y: number };
export type Positions = Record<string, Point>;

export const startPositions = (): Positions =>
  Object.fromEntries(NODES.map((n) => [n.id, { x: n.x, y: n.y }]));

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

/** Where a wire leaves or enters a card. */
function port(id: string, side: Side, pos: Positions): Point {
  const { x, y } = pos[id];
  const w = byId[id].w;
  if (side === "l") return { x, y: y + CARD_H / 2 };
  if (side === "r") return { x: x + w, y: y + CARD_H / 2 };
  if (side === "t") return { x: x + w / 2, y };
  return { x: x + w / 2, y: y + CARD_H };
}

/** A wire as a cubic curve: its path and the point half way along. */
export function wire(e: FlowEdge, pos: Positions) {
  const a = port(e.from, e.out, pos);
  const b = port(e.to, e.in, pos);
  let c1: Point;
  let c2: Point;
  if (e.out === "b" && e.in === "b") {
    const y = Math.max(a.y, b.y) + 50;
    c1 = { x: a.x, y };
    c2 = { x: b.x, y };
  } else if (e.out === "t" && e.in === "l") {
    c1 = { x: a.x, y: b.y };
    c2 = { x: a.x, y: b.y };
  } else if (e.out === "t" || e.out === "b") {
    const k = Math.abs(b.y - a.y) / 2;
    c1 = { x: a.x, y: a.y + k };
    c2 = { x: b.x, y: b.y - k };
  } else {
    const dir = e.out === "l" ? -1 : 1;
    const k = Math.max(40, Math.abs(b.x - a.x) / 2);
    c1 = { x: a.x + dir * k, y: a.y };
    c2 = { x: b.x - dir * k, y: b.y };
  }
  const mid = {
    x: (a.x + 3 * c1.x + 3 * c2.x + b.x) / 8,
    y: (a.y + 3 * c1.y + 3 * c2.y + b.y) / 8,
  };
  const n = (v: number) => Math.round(v * 10) / 10;
  return {
    d: `M${n(a.x)} ${n(a.y)} C${n(c1.x)} ${n(c1.y)}, ${n(c2.x)} ${n(c2.y)}, ${n(b.x)} ${n(b.y)}`,
    mid,
  };
}

export type LogLine = [who: string, what: string];

/** An example run, step by step: wires to travel, cards at work, log lines. */
export type RunStep =
  | { travel: string[] }
  | {
      work: string[];
      /** Who, then what happened. */
      log: LogLine[];
      gate?: boolean;
      again?: boolean;
    };

export const RUN: RunStep[] = [
  {
    work: ["request"],
    log: [
      [
        "request",
        "/design-change make the hero a big name and a graph of my path",
      ],
    ],
  },
  { travel: ["request-scout"] },
  {
    work: ["scout"],
    log: [["scout", "references saved in docs/inspiration/"]],
  },
  { travel: ["scout-director"] },
  { work: ["director"], log: [["director", "spec written in docs/specs/"]] },
  { travel: ["director-gate1"] },
  {
    work: ["gate1"],
    log: [["gate 1", "I read the spec and approve it"]],
    gate: true,
  },
  { travel: ["gate1-builder"] },
  {
    work: ["builder"],
    log: [["builder", "built on its own branch, small commits"]],
  },
  { travel: ["builder-critic", "builder-facts"] },
  {
    work: ["critic", "facts"],
    log: [
      ["critic", "round 1: a label overlaps on phones"],
      ["facts", "round 1: every sentence matches the facts"],
    ],
  },
  { travel: ["loop"] },
  {
    work: ["builder"],
    log: [["builder", "fixes the label (round 2)"]],
    again: true,
  },
  { travel: ["builder-critic", "builder-facts"] },
  {
    work: ["critic", "facts"],
    log: [
      ["critic", "round 2: looks right"],
      ["facts", "round 2: still fine"],
    ],
    again: true,
  },
  { travel: ["critic-gate2", "facts-gate2"] },
  {
    work: ["gate2"],
    log: [["gate 2", "I look at the screenshots and both reviews, then merge"]],
    gate: true,
  },
];

export const RUN_END: LogLine = ["done", "Going live is a separate decision."];

/** "opus" → "Opus"; an agent that inherits uses the session's model. */
export function modelName(model: string, long = false) {
  if (model === "inherit") return long ? "Same as the session" : "Session";
  return model.charAt(0).toUpperCase() + model.slice(1);
}
