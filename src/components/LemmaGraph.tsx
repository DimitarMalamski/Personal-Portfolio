import {
  axioms,
  fontysSemesters,
  numberedOpenProblems,
  otherWork,
} from "@/data/profile";
import type { NumberedProject } from "@/data/projects";
import { rosePath } from "@/components/RoseCurve";
import GraphHighlight from "@/components/GraphHighlight";

/*
 * §2's figure: what led to what, in time order. An arrow from A to B means
 * "A leads to B": high school led to Fontys, SoftUni and Fontys led to their
 * projects (Nanko, volunteer work, stands alone), and the internship counts
 * toward graduation, which leads to a possible master's. No project leads
 * to another project.
 *
 * Wide screens: every result gets its own slot, left to right in order of
 * its start date (order, not scale), with the years underneath. Results
 * that started in the same month share a slot. The lane of each node is
 * hand-placed below so that no arrow crosses another or passes through a
 * box. Braces under the years group the Fontys projects by semester, each
 * centred under its boxes. Phones get the same nodes as a list in time
 * order, with the arrows drawn as arcs in the left margin and the semesters
 * (and volunteer work) as small headings.
 *
 * Dashed means "not happened yet": only the open problems and the arrows
 * into them.
 */

export type GraphKind =
  | "Axiom"
  | "Lemma"
  | "Theorem"
  | "Problem"
  | "Conjecture";

export type GraphNode = {
  id: string;
  kind: GraphKind;
  number: string;
  title: string;
  href: string;
  uses: string[];
  /** Start (or expected) date as a decimal year; none for a plan. */
  start?: number;
  /** Its dates in words, read out with the node. */
  when: string;
  /**
   * A group it belongs to, read out with it and shown as a heading on
   * phones. Groups with `brace` (the Fontys semesters) also get a brace
   * under the years on wide screens.
   */
  group?: { name: string; detail?: string; dates?: string; brace?: boolean };
};

/** Row of each node on wide screens (0 = top). */
// Fontys sits in the middle lane so its arrows fan out above and below:
// the nearer a result, the farther its lane from Fontys, so no two arrows
// cross. Checked by trying every lane: four lanes cannot do it.
const LANES: Record<string, number> = {
  "high-school": 2,
  softuni: 0,
  "blooms-and-bakes-boutique": 1,
  fontys: 2,
  eventflow: 4,
  careerpath: 0,
  "sofft-dashboard": 1,
  "dropout-predictor": 3,
  runway: 2,
  // Top lane, so no semester brace sits right under it.
  nanko: 0,
  keenfinity: 1,
  graduation: 2,
  masters: 3,
};

const open = (kind: GraphKind) => kind === "Problem" || kind === "Conjecture";
const label = (n: GraphNode) => `${n.kind} ${n.number}`;

/** A project's Fontys semester (with a brace), or other work it was. */
function groupOf(slug: string): GraphNode["group"] {
  const s = fontysSemesters.find((s) => s.projects.includes(slug));
  if (s)
    return {
      name: `Semester ${s.number}`,
      detail: s.name,
      dates: s.dates,
      brace: true,
    };
  const o = otherWork.find((o) => o.projects.includes(slug));
  return o && { name: o.name };
}

function buildNodes(projects: NumberedProject[]): GraphNode[] {
  return [
    ...axioms.map((a) => ({
      id: a.id,
      kind: "Axiom" as const,
      number: a.number,
      title: a.short,
      href: "#definition",
      uses: a.uses,
      start: a.start,
      when: a.period,
    })),
    ...projects.map((p) => ({
      id: p.slug,
      kind: p.kind,
      number: p.number,
      title: p.title.length <= 18 ? p.title : p.short,
      // Theorems have their own proof page; lemmas live in §2.
      href:
        p.kind === "Theorem" ? `/proofs/${p.slug}` : `#theorem-${p.slug}`,
      uses: p.uses,
      start: p.start,
      when: p.period,
      group: groupOf(p.slug),
    })),
    ...numberedOpenProblems.map((p) => ({
      id: p.id,
      kind: p.kind,
      number: p.number,
      title: p.graphTitle,
      href: "#open-problems",
      uses: p.uses,
      start: p.start,
      when: p.when,
    })),
  ];
}

type Placed = GraphNode & {
  /** Position in time order; results that start together share one. */
  slot: number;
  /** Row on wide screens. */
  lane: number;
  /** Row on phones: one per node. */
  row: number;
};

/**
 * Puts the nodes in time order (undated ones last) and gives each a slot
 * and a lane. A node without a hand-placed lane takes the first lane that
 * is free in its own and the neighbouring slots, so boxes never overlap.
 */
function place(nodes: GraphNode[], lanes: Record<string, number>): Placed[] {
  const sorted = nodes
    .map((n, i) => ({ n, i }))
    .sort(
      (a, b) =>
        (a.n.start ?? Infinity) - (b.n.start ?? Infinity) || a.i - b.i,
    )
    .map(({ n }) => n);

  let slot = -1;
  const placed: Placed[] = sorted.map((n, row) => {
    const prev = sorted[row - 1];
    if (!(prev && n.start !== undefined && prev.start === n.start)) slot += 1;
    return { ...n, slot, row, lane: lanes[n.id] ?? -1 };
  });

  for (const n of placed.filter((p) => p.lane < 0)) {
    const taken = placed
      .filter((p) => p.lane >= 0 && Math.abs(p.slot - n.slot) <= 1)
      .map((p) => p.lane);
    n.lane = 0;
    while (taken.includes(n.lane)) n.lane += 1;
  }
  return placed;
}

type Layout = {
  name: "wide" | "narrow";
  width: number;
  height: number;
  box: (n: Placed) => { x: number; y: number; w: number; h: number };
  /** Arrow from `a` to `b`, where `a` leads to `b`. */
  edge: (a: Placed, b: Placed) => string;
  /** Wide only: where the year axis runs. */
  axisY?: number;
};

type Group = NonNullable<GraphNode["group"]> & { first: Placed; last: Placed };

const groupName = (g: { name: string; detail?: string }) =>
  g.detail ? `${g.name}, ${g.detail}` : g.name;

/** Runs of neighbours (in time order) that share a group. */
function groupsOf(nodes: Placed[]): Group[] {
  const groups: Group[] = [];
  nodes.forEach((n, i) => {
    if (!n.group) return;
    const current = groups[groups.length - 1];
    if (current?.name === n.group.name && current.last === nodes[i - 1]) {
      current.last = n;
    } else {
      groups.push({ ...n.group, first: n, last: n });
    }
  });
  return groups;
}

/* Wide: boxes 168 × 52, slots 104 apart, lanes 88 apart. */
const W = { w: 168, h: 52, step: 104, lane: 88, x0: 6, y0: 16 };

/** Height of one row of braces with its two-line label. */
const BRACE_ROW = 50;

/**
 * Each semester's brace runs under the full width of its boxes, from the
 * first box's left edge to the last box's right edge. Boxes of neighbouring
 * slots overlap side by side, so a brace that would meet the one before it
 * drops to the next row.
 */
function braceRows(nodes: Placed[]) {
  const ends: number[] = [];
  return groupsOf(nodes)
    .filter((g) => g.brace)
    .map((g) => {
      const x1 = W.x0 + g.first.slot * W.step;
      const x2 = W.x0 + g.last.slot * W.step + W.w;
      let row = 0;
      while (ends[row] !== undefined && ends[row] + 12 > x1) row += 1;
      ends[row] = x2;
      return { g, x1, x2, row };
    });
}

function wideLayout(nodes: Placed[]): Layout {
  const slots = Math.max(...nodes.map((n) => n.slot));
  const lanes = Math.max(...nodes.map((n) => n.lane));
  const box = (n: Placed) => ({
    x: W.x0 + n.slot * W.step,
    y: W.y0 + n.lane * W.lane,
    w: W.w,
    h: W.h,
  });
  const axis = W.y0 + lanes * W.lane + W.h + 20;
  // Years under the axis, then the rows of braces with two-line labels.
  const rows = Math.max(0, ...braceRows(nodes).map((b) => b.row + 1));
  const below = rows ? 30 + rows * BRACE_ROW : 28;
  // Arrows out of each node, to spread the ones that leave the same box.
  const outOf = (n: Placed) => nodes.filter((m) => m.uses.includes(n.id));
  const side = (a: Placed, b: Placed) => Math.sign(b.lane - a.lane);
  // A target that starts within 60 units of A's right edge, above or below
  // it, is reached by a quarter-curve out of A's top or bottom edge.
  const close = (a: Placed, b: Placed) =>
    Math.abs(b.slot - a.slot) >= 2 &&
    side(a, b) !== 0 &&
    box(b).x - (box(a).x + W.w) < 60;
  return {
    name: "wide",
    width: W.x0 * 2 + slots * W.step + W.w,
    height: axis + below,
    axisY: axis,
    box,
    edge: (from, to) => {
      const a = box(from);
      const b = box(to);
      const s = side(from, to);
      const y2 = b.y + b.h / 2;
      if (close(from, to)) {
        // The farther its lane, the farther left it leaves, so these never
        // cross: 12 units in from the corner, then 16 more for each.
        const k = outOf(from)
          .filter((m) => close(from, m) && side(from, m) === s)
          .filter((m) => Math.abs(m.lane - from.lane) < Math.abs(to.lane - from.lane))
          .length;
        const x = a.x + a.w - 12 - 16 * k;
        const y1 = s < 0 ? a.y : a.y + a.h;
        return `M${x} ${y1} C${x} ${y2} ${x} ${y2} ${b.x - 4} ${y2}`;
      }
      if (Math.abs(to.slot - from.slot) >= 2) {
        // An S-curve from the right edge of A to the left edge of B. When
        // several leave A's right edge, those going up start a little
        // higher and those going down a little lower.
        const fan = outOf(from).filter(
          (m) => Math.abs(m.slot - from.slot) >= 2 && !close(from, m),
        );
        const x1 = a.x + a.w;
        const y1 = a.y + a.h / 2 + (fan.length > 1 ? 10 * s : 0);
        const x2 = b.x - 4;
        const mid = (x1 + x2) / 2;
        return `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
      }
      // Neighbours overlap in x: a short straight arrow down (or up) in the
      // middle of the range they share.
      const x = (Math.max(a.x, b.x) + Math.min(a.x, b.x) + W.w) / 2;
      return b.y > a.y
        ? `M${x} ${a.y + a.h} L${x} ${b.y - 4}`
        : `M${x} ${a.y} L${x} ${b.y + b.h + 4}`;
    },
  };
}

/*
 * Narrow: years 0–36, arcs 36–92, boxes 92–336; rows 30 high every 36,
 * plus 16 for a group's heading above its first row.
 */
const N = { boxX: 92, w: 244, h: 30, step: 36, y0: 8, arcs: 54, heading: 16 };

function narrowLayout(nodes: Placed[]): Layout {
  const starts = groupsOf(nodes).map((g) => g.first.row);
  const box = (n: Placed) => ({
    x: N.boxX,
    y:
      N.y0 +
      n.row * N.step +
      starts.filter((row) => row <= n.row).length * N.heading,
    w: N.w,
    h: N.h,
  });
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const longest = Math.max(
    1,
    ...nodes.flatMap((n) => n.uses.map((u) => n.row - byId.get(u)!.row)),
  );
  // Each arc bulges left in proportion to the rows it spans, so longer
  // arcs sit outside shorter ones.
  const perRow = Math.min(10, N.arcs / longest);
  return {
    name: "narrow",
    width: 340,
    height: N.y0 + nodes.length * N.step + starts.length * N.heading,
    box,
    edge: (from, to) => {
      const a = box(from);
      const b = box(to);
      // Out of the lower half of A, into the upper half of B.
      const y1 = a.y + 20;
      const y2 = b.y + 10;
      const bulge = (to.row - from.row) * perRow;
      // A cubic with both handles at c reaches 3/4 of the way to c.
      const c = N.boxX - bulge / 0.75;
      return `M${N.boxX} ${y1} C${c} ${y1} ${c} ${y2} ${N.boxX - 4} ${y2}`;
    },
  };
}

/** First node of each year, for the year labels. */
function firstOfYear(nodes: Placed[]) {
  const seen = new Set<number>();
  return nodes.filter((n) => {
    if (n.start === undefined) return false;
    const year = Math.floor(n.start);
    if (seen.has(year)) return false;
    seen.add(year);
    return true;
  });
}

function Graph({
  nodes,
  layout,
  className,
}: {
  nodes: Placed[];
  layout: Layout;
  className: string;
}) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const wide = layout.name === "wide";
  const marker = `lemma-arrow-${layout.name}`;
  const years = firstOfYear(nodes);
  const last = nodes[nodes.length - 1];
  const axisY = layout.axisY ?? 0;
  const groups = groupsOf(nodes);

  return (
    <svg
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      className={`lemma-graph lemma-graph-${layout.name} w-full ${className}`}
      role="group"
      aria-label="What led to what, in time order: each link is a result with its dates and what led to it"
    >
      <defs>
        {["", "-on"].map((suffix) => (
          <marker
            key={suffix}
            id={`${marker}${suffix}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            // Fixed size in the drawing's own units, so a lit (thicker)
            // arrow keeps the same small head.
            markerUnits="userSpaceOnUse"
            markerWidth={wide ? 8.4 : 7}
            markerHeight={wide ? 8.4 : 7}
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
            d={layout.edge(byId.get(from)!, n)}
            fill="none"
            stroke="var(--graphite)"
            strokeWidth={1.2}
            strokeDasharray={open(n.kind) ? "4 4" : undefined}
            markerEnd={`url(#${marker})`}
            className="lemma-edge"
          />
        )),
      )}

      {/*
        The years and semesters: each node's label already says them, so
        screen readers skip these.
      */}
      <g aria-hidden="true" className="tabular" fontSize={13} fill="var(--graphite)">
        {wide && (
          <line
            x1={W.x0}
            x2={layout.box(last).x + W.w}
            y1={axisY}
            y2={axisY}
            stroke="var(--rule)"
            strokeWidth={1}
          />
        )}
        {years.map((n) => {
          const { x, y } = layout.box(n);
          const year = Math.floor(n.start!);
          return wide ? (
            <g key={year}>
              <line
                x1={x}
                x2={x}
                y1={axisY}
                y2={axisY + 6}
                stroke="var(--graphite)"
                strokeWidth={1}
              />
              <text x={x} y={axisY + 21}>
                {year}
              </text>
            </g>
          ) : (
            <text key={year} x={0} y={y + 20}>
              {year}
            </text>
          );
        })}
        {groups.map((g) => {
          if (!wide) {
            // A small heading above the first result of the group.
            const { x, y } = layout.box(g.first);
            return (
              <text key={g.name} x={x} y={y - 6}>
                {groupName(g)}
              </text>
            );
          }
          if (!g.brace) return null;
          // A brace under the years, under the full width of the group's
          // boxes; one that would meet its neighbour sits a row lower.
          const b = braceRows(nodes).find((b) => b.g.name === g.name);
          if (!b) return null;
          const { x1, x2 } = b;
          const mid = (x1 + x2) / 2;
          const top = axisY + 30 + b.row * BRACE_ROW;
          const h = 8;
          const r = 6;
          const m = top + h / 2;
          return (
            <g key={g.name} textAnchor="middle">
              <path
                d={`M${x1} ${top} Q${x1} ${m} ${x1 + r} ${m} L${mid - r} ${m} Q${mid} ${m} ${mid} ${top + h} Q${mid} ${m} ${mid + r} ${m} L${x2 - r} ${m} Q${x2} ${m} ${x2} ${top}`}
                fill="none"
                stroke="var(--graphite)"
                strokeWidth={1}
              />
              <text x={mid} y={top + h + 15}>
                {groupName(g)}
              </text>
              <text x={mid} y={top + h + 31}>
                {g.dates}
              </text>
            </g>
          );
        })}
      </g>

      {nodes.map((n) => {
        const { x, y, w, h } = layout.box(n);
        const from = n.uses.map((u) => {
          const source = byId.get(u)!;
          return `${label(source)} (${source.title})`;
        });
        const project = n.kind === "Lemma" || n.kind === "Theorem";
        const textX = x + (project ? (wide ? 36 : 30) : wide ? 12 : 10);
        const title = {
          fill: "var(--ink)",
          fontWeight: n.kind === "Theorem" ? 600 : 400,
        };
        return (
          <a
            key={n.id}
            href={n.href}
            data-node={n.id}
            data-uses={n.uses.join(" ")}
            className="lemma-node"
            aria-label={`${label(n)}: ${n.title}, ${n.when}${
              n.group ? `, ${groupName(n.group)}` : ""
            }${from.length ? `; led to by ${from.join(" and ")}` : ""}`}
          >
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              rx={4}
              fill="var(--paper)"
              stroke={project ? "var(--pen)" : "var(--graphite)"}
              strokeWidth={n.kind === "Theorem" ? 1.8 : 1}
              strokeDasharray={open(n.kind) ? "3 3" : undefined}
            />
            {project && (
              <path
                d={rosePath(
                  n.id,
                  x + (wide ? 19 : 15),
                  y + h / 2,
                  wide ? 11 : 9,
                )}
                fill="none"
                stroke="var(--pen)"
                strokeWidth={0.9}
                opacity={0.7}
              />
            )}
            {wide ? (
              <>
                <text
                  x={textX}
                  y={y + 20}
                  fontSize={13}
                  fontStyle="italic"
                  fill="var(--graphite)"
                >
                  {label(n)}
                </text>
                <text x={textX} y={y + 39} fontSize={14.5} {...title}>
                  {n.title}
                </text>
              </>
            ) : (
              <text x={textX} y={y + 20}>
                <tspan fontSize={13} fontStyle="italic" fill="var(--graphite)">
                  {label(n)}
                </tspan>
                <tspan dx={8} fontSize={15} {...title}>
                  {n.title}
                </tspan>
              </text>
            )}
          </a>
        );
      })}
    </svg>
  );
}

/**
 * The drawing itself, for any set of nodes: the wide graph from tablets up,
 * the list with arcs on phones. `/system` shows it with example nodes.
 */
export function ResultGraph({
  nodes,
  lanes = {},
  className,
}: {
  nodes: GraphNode[];
  lanes?: Record<string, number>;
  className?: string;
}) {
  const placed = place(nodes, lanes);
  return (
    <GraphHighlight className={className}>
      <Graph
        nodes={placed}
        layout={wideLayout(placed)}
        className="hidden md:block"
      />
      <Graph
        nodes={placed}
        layout={narrowLayout(placed)}
        className="mx-auto max-w-[340px] md:hidden"
      />
    </GraphHighlight>
  );
}

export default function LemmaGraph({
  projects,
}: {
  projects: NumberedProject[];
}) {
  return (
    <figure>
      <ResultGraph
        nodes={buildNodes(projects)}
        lanes={LANES}
        className="wide-figure"
      />
      <figcaption className="mt-4 max-w-[38rem] text-[0.9375rem]">
        <span className="font-bold">Figure 1.</span> What led to what.
        Results run in order of start date, from 2019 to the open problems of
        §3 (the spacing is not to scale). An arrow from A to B means A leads
        to B; Fontys projects are grouped by semester, and dashed boxes are
        still open. Point at a result to light up what led to it; select it to
        go to its statement.
      </figcaption>
    </figure>
  );
}
