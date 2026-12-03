import { axioms, corollary } from "@/data/profile";
import type { NumberedProject } from "@/data/projects";
import { rosePath } from "@/components/RoseCurve";
import GraphHighlight from "@/components/GraphHighlight";

/*
 * §2's figure: what led to what. Axioms (where I started) feed lemmas and
 * theorems (projects), which feed the corollary (what's next). An arrow from
 * A to B means "B builds on A", like a proof citing a lemma.
 *
 * Columns follow dependency depth; the lane of each node is hand-placed below
 * so that arrows don't cross. Phones get the same graph turned on its side.
 */

type Kind = "Axiom" | "Lemma" | "Theorem" | "Corollary";

type GraphNode = {
  id: string;
  kind: Kind;
  number: string;
  title: string;
  short: string;
  href: string;
  uses: string[];
};

/** Position across the flow (0 = top on desktop, left on phones). */
const LANES: Record<string, number> = {
  "math-school": 0,
  softuni: 1.5,
  fontys: 3,
  "dropout-predictor": 0,
  "blooms-and-bakes-boutique": 1,
  eventflow: 2,
  "sofft-dashboard": 3,
  runway: 0,
  careerpath: 2,
  nanko: 2.6,
  keenfinity: 1.3,
  corollary: 1.3,
};

function buildNodes(projects: NumberedProject[]): GraphNode[] {
  return [
    ...axioms.map((a) => ({
      id: a.id,
      kind: "Axiom" as const,
      number: a.number,
      title: a.short,
      short: a.short,
      href: "#definition",
      uses: [],
    })),
    ...projects.map((p) => ({
      id: p.slug,
      kind: p.kind,
      number: p.number,
      title: p.title.length <= 18 ? p.title : p.short,
      short: p.short,
      // Theorems have their own proof page; lemmas live in §2.
      href:
        p.kind === "Theorem" ? `/proofs/${p.slug}` : `#theorem-${p.slug}`,
      uses: p.uses,
    })),
    {
      id: "corollary",
      kind: "Corollary",
      number: "3.1",
      title: "TU Delft, next",
      short: "TU Delft",
      href: "#corollary",
      uses: corollary.uses,
    },
  ];
}

/** Longest chain of "builds on" below each node. */
function depths(nodes: GraphNode[]) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const memo = new Map<string, number>();
  const depth = (id: string): number => {
    if (!memo.has(id)) {
      const uses = byId.get(id)?.uses ?? [];
      memo.set(id, uses.length ? 1 + Math.max(...uses.map(depth)) : 0);
    }
    return memo.get(id)!;
  };
  return new Map(nodes.map((n) => [n.id, depth(n.id)]));
}

type Layout = {
  name: "wide" | "narrow";
  width: number;
  height: number;
  nodeW: number;
  nodeH: number;
  place: (depth: number, lane: number) => { x: number; y: number };
  /** Edge from the bottom/right of `a` to the top/left of `b`. */
  edge: (
    a: { x: number; y: number },
    b: { x: number; y: number },
  ) => string;
};

const WIDE: Layout = {
  name: "wide",
  // 60px between columns and 36px between rows, so arrows have room.
  width: 1320,
  height: 348,
  nodeW: 168,
  nodeH: 52,
  place: (depth, lane) => ({ x: 6 + depth * 228, y: 16 + lane * 88 }),
  edge: (a, b) => {
    const x1 = a.x + WIDE.nodeW;
    const y1 = a.y + WIDE.nodeH / 2;
    const x2 = b.x - 4;
    const y2 = b.y + WIDE.nodeH / 2;
    const mid = (x1 + x2) / 2;
    return `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
  },
};

const NARROW: Layout = {
  name: "narrow",
  width: 340,
  height: 460,
  nodeW: 78,
  nodeH: 46,
  place: (depth, lane) => ({ x: 4 + lane * 84, y: 8 + depth * 78 }),
  edge: (a, b) => {
    const x1 = a.x + NARROW.nodeW / 2;
    const y1 = a.y + NARROW.nodeH;
    const x2 = b.x + NARROW.nodeW / 2;
    const y2 = b.y - 4;
    const mid = (y1 + y2) / 2;
    return `M${x1} ${y1} C${x1} ${mid} ${x2} ${mid} ${x2} ${y2}`;
  },
};

function Graph({
  nodes,
  layout,
  className,
}: {
  nodes: GraphNode[];
  layout: Layout;
  className: string;
}) {
  const depth = depths(nodes);
  const pos = new Map(
    nodes.map((n, i) => [n.id, layout.place(depth.get(n.id)!, LANES[n.id] ?? i)]),
  );
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const wide = layout.name === "wide";
  const marker = `lemma-arrow-${layout.name}`;
  const label = (n: GraphNode) => `${n.kind} ${n.number}`;

  return (
    <svg
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      className={`lemma-graph lemma-graph-${layout.name} w-full ${className}`}
      role="group"
      aria-label="What led to what: each arrow points from a result to one that builds on it"
    >
      <defs>
        {["", "-on"].map((suffix) => (
          <marker
            key={suffix}
            id={`${marker}${suffix}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path
              d="M1 1L9 5L1 9z"
              fill={suffix ? "var(--pen)" : "var(--graphite)"}
            />
          </marker>
        ))}
      </defs>

      {nodes.flatMap((n) =>
        n.uses.map((from) => (
          <path
            key={`${from}-${n.id}`}
            data-edge-from={from}
            data-edge-to={n.id}
            d={layout.edge(pos.get(from)!, pos.get(n.id)!)}
            fill="none"
            stroke="var(--graphite)"
            strokeWidth={1.2}
            strokeDasharray={n.kind === "Corollary" ? "4 4" : undefined}
            markerEnd={`url(#${marker})`}
            className="lemma-edge"
          />
        )),
      )}

      {nodes.map((n) => {
        const { x, y } = pos.get(n.id)!;
        const uses = n.uses.map((u) => label(byId.get(u)!));
        const project = n.kind === "Lemma" || n.kind === "Theorem";
        const textX = wide ? x + (project ? 36 : 12) : x + layout.nodeW / 2;
        return (
          <a
            key={n.id}
            href={n.href}
            data-node={n.id}
            data-uses={n.uses.join(" ")}
            className="lemma-node"
            aria-label={`${label(n)}: ${n.title}${
              uses.length ? `, builds on ${uses.join(" and ")}` : ""
            }`}
          >
            <rect
              x={x}
              y={y}
              width={layout.nodeW}
              height={layout.nodeH}
              rx={4}
              fill="var(--paper)"
              stroke={n.kind === "Axiom" ? "var(--graphite)" : "var(--pen)"}
              strokeWidth={n.kind === "Theorem" ? 1.8 : 1}
              strokeDasharray={
                n.kind === "Axiom" || n.kind === "Corollary" ? "3 3" : undefined
              }
            />
            {wide && project && (
              <path
                d={rosePath(n.id, x + 19, y + layout.nodeH / 2, 11)}
                fill="none"
                stroke="var(--pen)"
                strokeWidth={0.9}
                opacity={0.7}
              />
            )}
            <text
              x={textX}
              y={y + (wide ? 20 : 18)}
              textAnchor={wide ? "start" : "middle"}
              fontSize={wide ? 13 : 11}
              fontStyle="italic"
              fill="var(--graphite)"
            >
              {label(n)}
            </text>
            <text
              x={textX}
              y={y + (wide ? 39 : 35)}
              textAnchor={wide ? "start" : "middle"}
              fontSize={wide ? 14.5 : 12.5}
              fontWeight={n.kind === "Theorem" ? 600 : 400}
              fill="var(--ink)"
            >
              {wide ? n.title : n.short}
            </text>
          </a>
        );
      })}
    </svg>
  );
}

export default function LemmaGraph({
  projects,
}: {
  projects: NumberedProject[];
}) {
  const nodes = buildNodes(projects);
  return (
    <figure>
      <GraphHighlight className="wide-figure">
        <Graph nodes={nodes} layout={WIDE} className="hidden md:block" />
        <Graph
          nodes={nodes}
          layout={NARROW}
          className="mx-auto max-w-[340px] md:hidden"
        />
      </GraphHighlight>
      <figcaption className="mt-4 max-w-[38rem] text-[0.9375rem]">
        <span className="font-bold">Figure 1.</span> What led to what. An
        arrow from A to B means B builds on A, the way a proof cites a lemma.
        Point at a result to light up everything it builds on; select it to
        read its proof.
      </figcaption>
    </figure>
  );
}
