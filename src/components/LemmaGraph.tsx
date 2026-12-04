import {
  axioms,
  fontysSemesters,
  numberedOpenProblems,
  otherWork,
} from "@/data/profile";
import type { NumberedProject } from "@/data/projects";
import { rosePath } from "@/components/RoseCurve";
import MarginNote from "@/components/MarginNote";
import GraphHighlight from "@/components/GraphHighlight";
import ScrollFrame from "@/components/ScrollFrame";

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
  group?: {
    name: string;
    detail?: string;
    dates?: string;
    /** First and last day, as decimal years, for the brace. */
    from?: number;
    to?: number;
    brace?: boolean;
  };
};

/** Row of each node on wide screens (0 = top). */
// Fontys sits in the middle lane; its arrows share a trunk in the gap below
// it and branch up or down to each result, so none cross or pass a box.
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
  // Top lane, away from the semester braces under the axis.
  nanko: 0,
  // Below the trunk out of Fontys, so its branch misses Runway.
  keenfinity: 3,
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
      from: s.from,
      to: s.to,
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
  /** Wide only: the time axis, its year labels, breaks and braces. */
  xOf?: (t: number) => number;
  years?: number[];
  breaks?: number[];
  braces?: Brace[];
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

/*
 * Wide: drawn to scale in time. Boxes 168 × 52, lanes 88 apart; one month
 * is PX units wide, so results months apart sit months apart. A quiet gap
 * of more than 18 months is shortened: six months after the last result,
 * a break (≈) on the axis, then from January of the next result's year.
 */
const W = { w: 168, h: 52, lane: 88, x0: 6, y0: 16 };
const PX = 30;
const YEAR = PX * 12;
/** Width of a shortened gap, drawn as a break on the axis. */
const BREAK = 40;

type Piece = { t0: number; t1: number; x0: number };

/** The time axis: linear pieces, with breaks between them. */
function timeScale(nodes: Placed[]) {
  const starts = [
    ...new Set(nodes.flatMap((n) => (n.start === undefined ? [] : [n.start]))),
  ].sort((a, b) => a - b);
  const pieces: Piece[] = [];
  let piece: Piece = { t0: starts[0], t1: starts[0], x0: W.x0 };
  starts.forEach((t, i) => {
    const prev = starts[i - 1];
    if (prev !== undefined && t - prev > 1.5) {
      piece.t1 = prev + 0.5;
      pieces.push(piece);
      const x = piece.x0 + (piece.t1 - piece.t0) * YEAR + BREAK;
      piece = { t0: Math.floor(t), t1: t, x0: x };
    }
    piece.t1 = Math.max(piece.t1, t);
  });
  // Room after the last result for its box and its semester.
  piece.t1 += 0.5;
  pieces.push(piece);

  const xOf = (t: number) => {
    const i = pieces.findLastIndex((p) => p.t0 <= t);
    const p = pieces[Math.max(i, 0)];
    if (t <= p.t1 || i === pieces.length - 1)
      return p.x0 + (t - p.t0) * YEAR;
    // Inside a break: squeeze it into its gap.
    const end = p.x0 + (p.t1 - p.t0) * YEAR;
    const next = pieces[i + 1];
    return end + ((t - p.t1) / (next.t0 - p.t1)) * BREAK;
  };
  const last = pieces[pieces.length - 1];
  const end = last.x0 + (last.t1 - last.t0) * YEAR;
  // Januaries that fall on a linear piece get a year label.
  const years = pieces.flatMap((p) => {
    const out: number[] = [];
    for (let y = Math.ceil(p.t0); y <= p.t1; y += 1) out.push(y);
    return out;
  });
  const breaks = pieces
    .slice(0, -1)
    .map((p) => p.x0 + (p.t1 - p.t0) * YEAR + BREAK / 2);
  return { xOf, end, years, breaks };
}

/** Height of one row of braces with its three-line label. */
const BRACE_ROW = 66;

type Brace = {
  name: string;
  detail?: string;
  dates?: string;
  x1: number;
  x2: number;
  row: number;
};

/**
 * Each semester's brace runs from its first day to its last on the time
 * axis. A brace (or label) that would meet the one before it drops a row.
 */
function bracesOf(
  nodes: Placed[],
  xOf: (t: number) => number,
): Brace[] {
  const ends: number[] = [];
  return groupsOf(nodes)
    .filter((g) => g.brace)
    .map((g) => {
      const from = g.from ?? g.first.start ?? 0;
      const to = g.to ?? g.last.start ?? from;
      const x1 = xOf(from) + 3;
      const x2 = xOf(to) - 3;
      // Labels are about 130 units wide, centred under the brace.
      const mid = (x1 + x2) / 2;
      const left = Math.min(x1, mid - 66);
      let row = 0;
      while (ends[row] !== undefined && ends[row] > left) row += 1;
      ends[row] = Math.max(x2, mid + 66) + 2;
      return { ...g, x1, x2, row };
    });
}

function wideLayout(nodes: Placed[]): Layout {
  const lanes = Math.max(...nodes.map((n) => n.lane));
  const { xOf, end, years, breaks } = timeScale(nodes);
  // A plan without a date sits just after the last dated result.
  const undated = end + 32;
  const box = (n: Placed) => ({
    x: n.start === undefined ? undated : xOf(n.start),
    y: W.y0 + n.lane * W.lane,
    w: W.w,
    h: W.h,
  });
  const axis = W.y0 + lanes * W.lane + W.h + 20;
  const braces = bracesOf(nodes, xOf);
  const rows = Math.max(0, ...braces.map((b) => b.row + 1));
  const below = rows ? 30 + rows * BRACE_ROW : 28;
  const outOf = (n: Placed) => nodes.filter((m) => m.uses.includes(n.id));
  const r = 6;
  return {
    name: "wide",
    width: Math.max(undated, ...nodes.map((n) => box(n).x)) + W.w + W.x0,
    height: axis + below,
    axisY: axis,
    xOf,
    years,
    breaks,
    braces,
    box,
    edge: (from, to) => {
      const a = box(from);
      const b = box(to);
      const y2 = b.y + b.h / 2;
      const down = b.y > a.y;
      // Boxes that overlap in x: a straight arrow down (or up).
      if (b.x < a.x + a.w) {
        const x = Math.min(a.x + a.w - 12, b.x + b.w - 12);
        return down
          ? `M${x} ${a.y + a.h} L${x} ${b.y - 4}`
          : `M${x} ${a.y} L${x} ${b.y + b.h + 4}`;
      }
      // Many arrows out of one box (Fontys) share a trunk: down from the
      // box into the gap below it, along the gap, then a branch up or down
      // just before each result, into its left edge. No two can cross.
      if (outOf(from).length >= 3) {
        const x0 = a.x + a.w - 12;
        const yT = a.y + a.h + (W.lane - W.h) / 2;
        const xb = b.x - 14;
        const v = y2 > yT ? 1 : -1;
        return (
          `M${x0} ${a.y + a.h} L${x0} ${yT - r} Q${x0} ${yT} ${x0 + r} ${yT} ` +
          `L${xb - r} ${yT} Q${xb} ${yT} ${xb} ${yT + r * v} ` +
          `L${xb} ${y2 - r * v} Q${xb} ${y2} ${xb + r} ${y2} L${b.x - 4} ${y2}`
        );
      }
      const x1 = a.x + a.w;
      const y1 = a.y + a.h / 2;
      // A target just past the box, above or below: a quarter-curve out of
      // the box's top or bottom edge.
      if (b.y !== a.y && b.x - x1 < 60) {
        const x = x1 - 12;
        const yA = down ? a.y + a.h : a.y;
        return `M${x} ${yA} C${x} ${y2} ${x} ${y2} ${b.x - 4} ${y2}`;
      }
      // Otherwise an S-curve from the right edge of A to the left edge of B.
      const x2 = b.x - 4;
      const mid = (x1 + x2) / 2;
      return `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`;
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
  width,
}: {
  nodes: Placed[];
  layout: Layout;
  className: string;
  /** A fixed width in pixels (one unit each); otherwise it fills its box. */
  width?: number;
}) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const wide = layout.name === "wide";
  const marker = `lemma-arrow-${layout.name}`;
  const years = firstOfYear(nodes);
  const axisY = layout.axisY ?? 0;
  const groups = groupsOf(nodes);

  return (
    <svg
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      width={width}
      className={`lemma-graph lemma-graph-${layout.name} ${width ? "max-w-none" : "w-full"} ${className}`}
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
            x2={layout.width - W.x0}
            y1={axisY}
            y2={axisY}
            stroke="var(--rule)"
            strokeWidth={1}
          />
        )}
        {wide &&
          layout.years!.map((year) => {
            const x = layout.xOf!(year);
            return (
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
            );
          })}
        {wide &&
          // A shortened stretch of quiet time: a break on the axis.
          layout.breaks!.map((x) => (
            <path
              key={x}
              d={`M${x - 7} ${axisY + 5} L${x - 1} ${axisY - 5} M${x + 1} ${axisY + 5} L${x + 7} ${axisY - 5}`}
              stroke="var(--graphite)"
              strokeWidth={1}
              fill="none"
            />
          ))}
        {!wide &&
          years.map((n) => (
            <text key={n.start} x={0} y={layout.box(n).y + 20}>
              {Math.floor(n.start!)}
            </text>
          ))}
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
          return null;
        })}
        {wide &&
          layout.braces!.map((b) => {
            // A brace under the years, from the semester's first day to
            // its last; one that would meet its neighbour sits a row lower.
            const { x1, x2 } = b;
            const mid = (x1 + x2) / 2;
            const top = axisY + 30 + b.row * BRACE_ROW;
            const h = 8;
            const m = top + h / 2;
            const c = 6;
            return (
              <g key={b.name} textAnchor="middle">
                <path
                  d={`M${x1} ${top} Q${x1} ${m} ${x1 + c} ${m} L${mid - c} ${m} Q${mid} ${m} ${mid} ${top + h} Q${mid} ${m} ${mid + c} ${m} L${x2 - c} ${m} Q${x2} ${m} ${x2} ${top}`}
                  fill="none"
                  stroke="var(--graphite)"
                  strokeWidth={1}
                />
                <text x={mid} y={top + h + 15}>
                  {b.name}
                </text>
                <text x={mid} y={top + h + 31}>
                  {b.detail}
                </text>
                <text x={mid} y={top + h + 47}>
                  {b.dates}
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
  note,
  frameLabel = "Figure, scrolls sideways",
  linkedTo,
}: {
  nodes: GraphNode[];
  lanes?: Record<string, number>;
  className?: string;
  /** A handwritten note pointing down at the top of node `at` (wide only). */
  note?: { at: string; text: React.ReactNode };
  /** Name of the sideways-scrolling frame on wide screens. */
  frameLabel?: string;
  /**
   * Id of an element around the graph whose `data-statement` elements
   * light their node on hover or focus, and the other way round.
   */
  linkedTo?: string;
}) {
  const placed = place(nodes, lanes);
  const wide = wideLayout(placed);
  const target = note && placed.find((n) => n.id === note.at);
  // The note's arrow tip is about 9 across and 117 down from its corner.
  const tip = target && wide.box(target);
  return (
    <GraphHighlight className={className} scope={linkedTo}>
      {/*
        Drawn to scale, so wider than the page: it scrolls sideways in its
        own frame, which opens at the newest end (see ScrollFrame).
      */}
      <ScrollFrame label={frameLabel} className="hidden md:block">
        <div className="relative" style={{ width: wide.width }}>
          <Graph
            nodes={placed}
            layout={wide}
            className="block"
            width={wide.width}
          />
          {note && tip && (
            <MarginNote
              arrow="down-left"
              free
              style={{ left: tip.x + tip.w - 66, top: tip.y - 121 }}
            >
              {note.text}
            </MarginNote>
          )}
        </div>
      </ScrollFrame>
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
  linkedTo,
}: {
  projects: NumberedProject[];
  /** Id of the section whose statements light their node (§2). */
  linkedTo?: string;
}) {
  return (
    <figure>
      <ResultGraph
        nodes={buildNodes(projects)}
        lanes={LANES}
        className="wide-figure"
        note={{
          at: "graduation",
          text: (
            <>
              <span className="block whitespace-nowrap">point at a box</span>
              <span className="block whitespace-nowrap">
                to see what led to it
              </span>
            </>
          ),
        }}
        frameLabel="Figure 1, scrolls sideways"
        linkedTo={linkedTo}
      />
      <figcaption className="mt-4 max-w-[38rem] text-[0.9375rem]">
        <span className="font-bold">Figure 1.</span> What led to what.
        Results in time order, from 2019 to the open problems of §3, drawn to
        scale by month; quiet years are shortened (// on the axis). It
        opens at the newest results; scroll left, or use the buttons, for
        earlier ones. An arrow from A to B means A leads to B; Fontys
        projects are grouped by semester, and dashed boxes are still open. Point at a result, or at its statement below, to light up
        what led to it; select it to go to its statement.
      </figcaption>
    </figure>
  );
}
