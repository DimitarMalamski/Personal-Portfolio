"use client";

import { useId, useState } from "react";
import type { Diagram, DiagramNode } from "@/data/builds";

/*
 * "How it is built": a project's parts as boxes in the notebook's pen, the
 * things outside the project (a database, OpenAI, a visitor) in dashed
 * pencil, and pencil arrows for "uses". Pointing at a part, or focusing
 * it, lights it and its direct connections in red pen and fades the rest.
 * The lines draw themselves once when the figure scrolls into view
 * (InkReveal, [data-ink]); with reduced motion or without JavaScript the
 * drawing simply shows. On phones it keeps its size and scrolls sideways.
 * A `flow` diagram (a CI pipeline) reads its arrows as "then" instead.
 */

type Point = [number, number];

const centre = (n: DiagramNode): Point => [n.x + n.w / 2, n.y + n.h / 2];

/** Where the line from the box's centre towards `to` leaves the box. */
function exit(n: DiagramNode, to: Point, gap = 0): Point {
  const [cx, cy] = centre(n);
  const dx = to[0] - cx;
  const dy = to[1] - cy;
  const t = Math.min(
    dx ? (n.w / 2 + gap) / Math.abs(dx) : Infinity,
    dy ? (n.h / 2 + gap) / Math.abs(dy) : Infinity,
  );
  return [cx + dx * t, cy + dy * t];
}

/** A hexagon filling the box (the domain of a hexagonal architecture). */
function hexPath(n: DiagramNode) {
  const q = n.h / 4;
  const cx = n.x + n.w / 2;
  return `M${cx} ${n.y} L${n.x + n.w} ${n.y + q} L${n.x + n.w} ${n.y + n.h - q} L${cx} ${n.y + n.h} L${n.x} ${n.y + n.h - q} L${n.x} ${n.y + q} Z`;
}

const boxPath = (n: DiagramNode) =>
  `M${n.x} ${n.y} H${n.x + n.w} V${n.y + n.h} H${n.x} Z`;

const f = (v: number) => Math.round(v * 10) / 10;

export default function BuildDiagram({
  diagram: d,
  title,
  label = `How ${title} is built`,
}: {
  diagram: Diagram;
  /** The project's name, for the figure's accessible name. */
  title: string;
  /** The figure's accessible name, if not "How <title> is built". */
  label?: string;
}) {
  const [active, setActive] = useState<string | null>(null);
  const id = useId();
  const byId = new Map(d.nodes.map((n) => [n.id, n]));

  const near = new Set<string>();
  if (active) {
    near.add(active);
    for (const e of d.edges) {
      if (e.from === active) near.add(e.to);
      if (e.to === active) near.add(e.from);
    }
  }

  const names = (ids: string[]) =>
    ids.map((i) => byId.get(i)!.label).join(", ");
  const describe = (n: DiagramNode) => {
    const uses = d.edges
      .filter((e) => e.from === n.id && !e.plain)
      .map((e) => e.to);
    const usedBy = d.edges
      .filter((e) => e.to === n.id && !e.plain)
      .map((e) => e.from);
    const parts = d.edges
      .filter((e) => e.to === n.id && e.plain)
      .map((e) => e.from);
    return [
      `${n.label}${n.sub ? ` (${n.sub})` : ""}${n.outside ? ", outside the project" : ""}.`,
      uses.length ? `${d.flow ? "Then" : "Uses"} ${names(uses)}.` : "",
      usedBy.length ? `${d.flow ? "After" : "Used by"} ${names(usedBy)}.` : "",
      parts.length ? `Includes ${names(parts)}.` : "",
    ]
      .filter(Boolean)
      .join(" ");
  };

  return (
    <div className="build-scroll -mx-6 overflow-x-auto px-6 pb-2 lg:mx-0 lg:overflow-visible lg:px-0">
      <svg
        viewBox={`0 0 ${d.width} ${d.height}`}
        role="group"
        aria-label={label}
        aria-describedby={`${id}-desc`}
        data-ink
        data-lit={active ? "" : undefined}
        className="build-diagram ink-draw block h-auto w-full min-w-[56rem] max-w-[75rem] overflow-visible lg:min-w-0"
        onMouseLeave={() => setActive(null)}
      >
        {d.rings?.map((r) => (
          <g key={r.label} aria-hidden className="build-ring">
            <polygon
              points={r.points}
              fill="none"
              stroke="var(--pen)"
              strokeOpacity={0.45}
              strokeWidth={1.2}
              strokeDasharray={r.dashed ? "5 6" : undefined}
            />
            <text
              x={r.lx}
              y={r.ly}
              textAnchor="middle"
              fontSize={15}
              fill="var(--graphite)"
              className="smallcaps"
            >
              {r.label}
            </text>
          </g>
        ))}

        <g aria-hidden>
          {d.edges.map((e) => {
            const a = byId.get(e.from)!;
            const b = byId.get(e.to)!;
            const towardsB = e.via ?? centre(b);
            const towardsA = e.via ?? centre(a);
            const [x1, y1] = exit(a, towardsB, 4);
            const [x2, y2] = exit(b, towardsA, 6);
            const line = e.via
              ? `M${f(x1)} ${f(y1)} Q${e.via[0]} ${e.via[1]} ${f(x2)} ${f(y2)}`
              : `M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}`;
            // An open, hand-drawn arrowhead along the last direction.
            const [px, py] = e.via ?? [x1, y1];
            const ang = Math.atan2(y2 - py, x2 - px);
            const head = (s: number) =>
              `${f(x2 - 11 * Math.cos(ang + s))} ${f(y2 - 11 * Math.sin(ang + s))}`;
            const lit = active && (e.from === active || e.to === active);
            return (
              <g
                key={`${e.from}-${e.to}`}
                className="build-edge"
                data-lit={lit ? "" : undefined}
                data-dim={active && !lit ? "" : undefined}
              >
                <path d={line} pathLength={1} fill="none" strokeWidth={1.4} />
                {!e.plain && (
                  <path
                    d={`M${head(0.45)} L${f(x2)} ${f(y2)} L${head(-0.45)}`}
                    pathLength={1}
                    fill="none"
                    strokeWidth={1.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
              </g>
            );
          })}
        </g>

        {d.nodes.map((n) => {
          const [cx, cy] = centre(n);
          const lit = active === n.id;
          return (
            <g
              key={n.id}
              tabIndex={0}
              role="img"
              aria-label={describe(n)}
              className="build-node"
              data-kind={n.outside ? "outside" : n.team ? "team" : "own"}
              data-lit={lit ? "" : undefined}
              data-near={active && near.has(n.id) && !lit ? "" : undefined}
              data-dim={active && !near.has(n.id) ? "" : undefined}
              onMouseEnter={() => setActive(n.id)}
              onFocus={() => setActive(n.id)}
              onBlur={() => setActive(null)}
            >
              {n.outside ? (
                <rect
                  x={n.x}
                  y={n.y}
                  width={n.w}
                  height={n.h}
                  strokeDasharray="5 5"
                  strokeWidth={1.4}
                />
              ) : (
                <path
                  d={n.hex ? hexPath(n) : boxPath(n)}
                  pathLength={1}
                  strokeWidth={n.hex ? 2 : 1.5}
                />
              )}
              <text
                x={cx}
                y={n.sub ? cy - 3 : cy + 6}
                textAnchor="middle"
                fontSize={n.hex ? 26 : 19}
                className="build-label"
              >
                {n.label}
              </text>
              {n.sub && (
                <text
                  x={cx}
                  y={cy + (n.hex ? 26 : 19)}
                  textAnchor="middle"
                  fontSize={15}
                  className="build-sub"
                >
                  {n.sub}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <p id={`${id}-desc`} className="sr-only">
        {d.nodes.map(describe).join(" ")}
      </p>
    </div>
  );
}
