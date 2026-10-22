import { milestones } from "@/data/profile";
import type { NumberedProject } from "@/data/projects";
import { rosePath } from "@/components/RoseCurve";
import GraphSweep from "@/components/GraphSweep";

/*
 * Projects plotted on a coordinate plane: time runs left to right, solo to
 * team runs bottom to top. Each project is an interval [start, end] with its
 * rose-curve fingerprint. The axis is broken after school, so the busy
 * 2025 – 2027 stretch gets most of the width.
 */

const W = 1000;
const H = 440;
const LEFT = 64;
const RIGHT = 24;
const TOP = 24;
const BOTTOM = 64;
const PW = W - LEFT - RIGHT;
const PH = H - TOP - BOTTOM;
const AXIS_Y = TOP + PH;

// Two stretches of time with an axis break between them.
const EARLY = { from: 2019, to: 2024.3, x0: 0, x1: 0.2 };
const LATE = { from: 2024.5, to: 2027.4, x0: 0.25, x1: 0.94 };
const BREAK_X = LEFT + PW * 0.225;

function xOf(year: number) {
  const s = year <= EARLY.to ? EARLY : LATE;
  const u = (year - s.from) / (s.to - s.from);
  return LEFT + PW * (s.x0 + (s.x1 - s.x0) * u);
}

/** Position along the time axis, 0 at the y-axis and 1 at the arrow tip. */
function tOf(x: number) {
  return ((x - LEFT) / PW).toFixed(4);
}

function yOf(team: number) {
  return TOP + 20 + (1 - team) * (PH - 44);
}

const ticks = [2019, 2021, 2023, 2025, 2026, 2027];

export default function TimelineGraph({
  projects,
}: {
  projects: NumberedProject[];
}) {
  return (
    <figure className="hidden md:block lg:-mr-16 xl:-mr-40">
      <GraphSweep>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="tabular w-full"
          role="group"
          aria-label="Projects on a timeline, from solo work at the bottom to team work at the top"
        >
          {/* Graph paper */}
          {Array.from({ length: 21 }, (_, i) => (
            <line
              key={`gx${i}`}
              x1={LEFT + (PW * i) / 20}
              x2={LEFT + (PW * i) / 20}
              y1={TOP}
              y2={AXIS_Y}
              stroke="var(--grid)"
            />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <line
              key={`gy${i}`}
              x1={LEFT}
              x2={LEFT + PW}
              y1={TOP + (PH * i) / 8}
              y2={TOP + (PH * i) / 8}
              stroke="var(--grid)"
            />
          ))}
  
          {/*
           * Axes. The data-draw attributes are hooks for GraphSweep, which
           * draws the graph as you scroll; without it everything is visible.
           */}
          <line
            data-draw="x-axis"
            x1={LEFT}
            x2={LEFT + PW * LATE.x1}
            y1={AXIS_Y}
            y2={AXIS_Y}
            stroke="var(--graphite)"
          />
          <g data-draw="future">
            <line
              x1={LEFT + PW * LATE.x1}
              x2={W - RIGHT}
              y1={AXIS_Y}
              y2={AXIS_Y}
              stroke="var(--graphite)"
              strokeDasharray="4 4"
            />
            <path
              d={`M${W - RIGHT - 8} ${AXIS_Y - 5} L${W - RIGHT} ${AXIS_Y} L${W - RIGHT - 8} ${AXIS_Y + 5}`}
              fill="none"
              stroke="var(--graphite)"
            />
          </g>
          <line
            data-draw="y-axis"
            x1={LEFT}
            x2={LEFT}
            y1={TOP}
            y2={AXIS_Y}
            stroke="var(--graphite)"
          />
          {/* Axis break */}
          <rect
            x={BREAK_X - 7}
            y={AXIS_Y - 6}
            width={14}
            height={12}
            fill="var(--paper)"
          />
          {[-4, 4].map((dx) => (
            <line
              key={dx}
              x1={BREAK_X + dx - 4}
              x2={BREAK_X + dx + 4}
              y1={AXIS_Y + 7}
              y2={AXIS_Y - 7}
              stroke="var(--graphite)"
            />
          ))}
  
          {/* Axis labels */}
          <g fontSize={14} fill="var(--graphite)">
            {ticks.map((year) => (
              <g key={year}>
                <line
                  x1={xOf(year)}
                  x2={xOf(year)}
                  y1={AXIS_Y}
                  y2={AXIS_Y + 5}
                  stroke="var(--graphite)"
                />
                <text x={xOf(year)} y={AXIS_Y + 22} textAnchor="middle">
                  {year}
                </text>
              </g>
            ))}
            <text
              x={W - RIGHT}
              y={AXIS_Y + 22}
              textAnchor="end"
              fontStyle="italic"
            >
              t → §3
            </text>
            <text x={LEFT - 10} y={AXIS_Y - 6} textAnchor="end">
              solo
            </text>
            <text x={LEFT - 10} y={TOP + 12} textAnchor="end">
              team
            </text>
          </g>
  
          {/* Milestones on the time axis */}
          <g fontSize={13} fill="var(--graphite)">
            {milestones.map((m, i) => (
              <g key={m.label} data-draw="reveal" data-t={tOf(xOf(m.year))}>
                <title>{`${m.label}: ${m.detail}`}</title>
                <circle
                  cx={xOf(m.year)}
                  cy={AXIS_Y}
                  r={4.5}
                  fill="var(--paper)"
                  stroke="var(--graphite)"
                  strokeWidth={1.5}
                />
                <text
                  x={xOf(m.year) + 2}
                  y={AXIS_Y - (i % 2 ? 30 : 12)}
                  fontStyle="italic"
                >
                  {m.label}
                </text>
              </g>
            ))}
          </g>
  
          {/* Projects */}
          {projects.map((p) => {
            const x0 = xOf(p.plot.start);
            const x1 = xOf(p.plot.end);
            const y = yOf(p.plot.team);
            const mid = (x0 + x1) / 2;
            const left = p.plot.label === "left";
            return (
              <a
                key={p.slug}
                href={`#theorem-${p.slug}`}
                aria-label={`${p.kind} ${p.number}: ${p.title}, ${p.period}`}
                className="graph-point"
                data-project
                data-t0={tOf(x0)}
                data-t1={tOf(x1)}
              >
                <title>{`${p.kind} ${p.number}. ${p.theorem}`}</title>
                {/* Larger invisible hit area */}
                <rect
                  x={Math.min(x0, x1) - 16}
                  y={y - 20}
                  width={x1 - x0 + 32}
                  height={40}
                  fill="transparent"
                />
                <path
                  data-draw="stroke"
                  d={rosePath(p.slug, mid, y, p.lowKey ? 11 : 15)}
                  fill="none"
                  stroke="var(--pen)"
                  strokeWidth={0.8}
                  opacity={0.55}
                  className="graph-rose"
                />
                <line
                  data-draw="stroke"
                  x1={x0}
                  x2={x1}
                  y1={y}
                  y2={y}
                  stroke="var(--pen)"
                  strokeWidth={3}
                  strokeLinecap="round"
                />
                <circle
                  data-draw="fade"
                  cx={mid}
                  cy={y}
                  r={p.lowKey ? 4 : 5.5}
                  fill="var(--pen)"
                  stroke="var(--paper)"
                  strokeWidth={2}
                />
                <text
                  data-draw="fade"
                  x={left ? x0 - 14 : x1 + 14}
                  y={y + 5}
                  textAnchor={left ? "end" : "start"}
                  fontSize={p.lowKey ? 13 : 15}
                  fill="var(--ink)"
                  opacity={p.lowKey ? 0.75 : 1}
                >
                  <tspan fill="var(--graphite)">{p.number} </tspan>
                  {p.title}
                </text>
              </a>
            );
          })}
  
          {/* The moving "t" line, only shown while GraphSweep runs. */}
          <g data-draw="playhead" data-span={PW} opacity={0} aria-hidden>
            <line
              x1={LEFT}
              x2={LEFT}
              y1={TOP}
              y2={AXIS_Y}
              stroke="var(--margin)"
              strokeDasharray="3 4"
            />
            <text
              x={LEFT + 6}
              y={TOP + 12}
              fontSize={14}
              fontStyle="italic"
              fill="var(--margin)"
            >
              t
            </text>
          </g>
        </svg>
      </GraphSweep>
      <figcaption className="mt-3 max-w-[38rem] text-[0.9375rem]">
        <span className="font-bold">Figure 1.</span> Each line is a project, from start to end. Click one to jump
        to its proof.
      </figcaption>
    </figure>
  );
}
