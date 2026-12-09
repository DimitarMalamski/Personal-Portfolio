"use client";

import { useEffect, useId, useRef, useState } from "react";

/*
 * §3's figure: the golden spiral drawn on Fibonacci squares, one square
 * per semester, smallest first. Done squares are tinted, the current one
 * hatched, the ones still to come empty. The spiral draws itself once as
 * it scrolls into view (InkReveal), a red dot marks "now", and past the
 * end a dashed quarter turn heads for what might come next.
 *
 * Which square is done or current is decided by the caller (on the server,
 * from the dates), so the page never flashes. Pointing at a square, or
 * focusing it, shows its semester on a small paper slip; without
 * JavaScript each square still has its text as its accessible name.
 */

export type SpiralSquare = {
  number: number;
  name?: string;
  dates?: string;
  /** Project titles. */
  projects: string[];
  state: "done" | "now" | "later";
};

// Sides 1, 1, 2, 3, 5, 8, 13, 21, each new square on the next side,
// turning clockwise. Origins (top-left corners) in Fibonacci units.
const SIDES = [1, 1, 2, 3, 5, 8, 13, 21];
const ORIGINS: [number, number][] = [
  [0, 0],
  [1, 0],
  [0, 1],
  [-3, 0],
  [-3, -5],
  [2, -5],
  [-3, 3],
  [-24, -5],
];
// Each square's quarter arc: from, to and centre.
const ARCS: [number, number][][] = [
  [
    [0, 1],
    [1, 0],
    [1, 1],
  ],
  [
    [1, 0],
    [2, 1],
    [1, 1],
  ],
  [
    [2, 1],
    [0, 3],
    [0, 1],
  ],
  [
    [0, 3],
    [-3, 0],
    [0, 0],
  ],
  [
    [-3, 0],
    [2, -5],
    [2, 0],
  ],
  [
    [2, -5],
    [10, 3],
    [2, 3],
  ],
  [
    [10, 3],
    [-3, 16],
    [-3, 3],
  ],
  [
    [-3, 16],
    [-24, -5],
    [-3, -5],
  ],
];
// The angle (degrees, clockwise from +x) where each arc starts.
const START = [180, 270, 0, 90, 180, 270, 0, 90];

// The next square (34) would sit above square 8; its arc is centred here.
const NEXT_CENTRE: [number, number] = [10, -5];
const NEXT_R = 34;
const NEXT_TO = 200;

const U = 12;
const X0 = -24.6;
const Y0 = -18.6;
const WIDTH = Math.round(35.2 * U);
const HEIGHT = Math.round(35.3 * U);
const X = (v: number) => +((v - X0) * U).toFixed(1);
const Y = (v: number) => +((v - Y0) * U).toFixed(1);

function pointOn(
  c: [number, number],
  r: number,
  deg: number,
): [number, number] {
  const a = (deg * Math.PI) / 180;
  return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
}

function spiralPath() {
  return SIDES.map((s, i) => {
    const [from, to] = ARCS[i];
    const move = i === 0 ? `M${X(from[0])} ${Y(from[1])} ` : "";
    return `${move}A${s * U} ${s * U} 0 0 1 ${X(to[0])} ${Y(to[1])}`;
  }).join(" ");
}

/** "Semester 2: Software" */
function squareTitle(s: SpiralSquare) {
  return `Semester ${s.number}${s.name ? `: ${s.name}` : ""}`;
}

/** The slip's last line: projects, "still to come", "· now". */
function squareNote(s: SpiralSquare) {
  const what = s.projects.length
    ? s.projects.join(", ")
    : s.state === "later"
      ? "still to come"
      : "";
  if (s.state !== "now") return what;
  return what ? `${what} · now` : "now";
}

function squareLabel(s: SpiralSquare) {
  const parts = [squareTitle(s), s.dates, s.projects.join(", ")];
  parts.push(
    s.state === "done" ? "Done" : s.state === "now" ? "Now" : "Still to come",
  );
  return parts.filter(Boolean).join(". ") + ".";
}

export default function GoldenSpiral({
  squares,
  number,
  end,
  endNote,
  next,
  label = "The semesters as squares on a golden spiral",
}: {
  /** Eight squares, smallest first. */
  squares: SpiralSquare[];
  /** The figure's number in its caption. */
  number: string;
  /** Where the spiral ends: "Bachelor of ICT". */
  end: string;
  /** Under it: "June 2028 · Problem 3.1". */
  endNote: string;
  /** The dashed next turn's hand label. */
  next: string;
  label?: string;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const wrap = useRef<HTMLDivElement>(null);
  // The open slip: which square, and where (CSS pixels in the figure,
  // whose width is w).
  const [tip, setTip] = useState<{
    i: number;
    x: number;
    y: number;
    w: number;
  } | null>(null);

  useEffect(() => {
    if (!tip) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTip(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [tip]);

  // Where a square sits in the figure, in CSS pixels.
  const anchor = (i: number) => {
    const w = wrap.current!.getBoundingClientRect().width;
    const k = w / WIDTH;
    const [qx, qy] = ORIGINS[i];
    const s = SIDES[i];
    return { x: X(qx + s / 2) * k, y: Y(qy + s / 2) * k, w };
  };

  const current = squares.findIndex((s) => s.state === "now");
  const lastDone = squares.map((s) => s.state).lastIndexOf("done");
  // "Now": the middle of the current semester's arc, or between semesters
  // at the end of the last one done.
  const now =
    current >= 0
      ? pointOn(ARCS[current][2], SIDES[current], START[current] + 45)
      : lastDone >= 0
        ? ARCS[lastDone][1]
        : ARCS[0][0];

  const nextEnd = pointOn(NEXT_CENTRE, NEXT_R, NEXT_TO);
  const [ex, ey] = [X(-24), Y(-5)];
  const open = tip ? squares[tip.i] : null;

  // Keep the slip inside the figure, so it never makes the page scroll
  // sideways: in the left half it starts at the pointer, in the right half
  // it ends there.
  let slipStyle: React.CSSProperties | undefined;
  if (tip) {
    const top = tip.y + 16;
    if (tip.x < tip.w / 2) {
      const left = Math.max(0, tip.x - 16);
      slipStyle = { left, top, maxWidth: Math.min(240, tip.w - left) };
    } else {
      const right = Math.max(0, tip.w - tip.x - 16);
      slipStyle = { right, top, maxWidth: Math.min(240, tip.w - right) };
    }
  }

  return (
    <figure className="golden-spiral">
      <div ref={wrap} className="relative" onMouseLeave={() => setTip(null)}>
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="group"
          aria-label={label}
          className="block h-auto w-full overflow-visible"
        >
          <defs>
            <pattern
              id={`${id}-hatch`}
              width={6}
              height={6}
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line x1={0} y1={0} x2={0} y2={6} className="gs-hatch" />
            </pattern>
          </defs>

          {squares.map((s, i) => {
            const side = SIDES[i];
            const [qx, qy] = ORIGINS[i];
            return (
              <g
                key={s.number}
                tabIndex={0}
                role="img"
                aria-label={squareLabel(s)}
                className="gs-square"
                data-state={s.state}
                data-open={tip?.i === i ? "" : undefined}
                onMouseMove={(e) => {
                  const box = wrap.current!.getBoundingClientRect();
                  setTip({
                    i,
                    x: e.clientX - box.left,
                    y: e.clientY - box.top,
                    w: box.width,
                  });
                }}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible"))
                    setTip({ i, ...anchor(i) });
                }}
                onBlur={() => setTip(null)}
              >
                <rect
                  x={X(qx)}
                  y={Y(qy)}
                  width={side * U}
                  height={side * U}
                  pointerEvents="all"
                  style={
                    s.state === "now"
                      ? { fill: `url(#${id}-hatch)` }
                      : undefined
                  }
                />
              </g>
            );
          })}

          <g aria-hidden data-ink className="gs-ink ink-draw">
            <path d={spiralPath()} pathLength={1} className="gs-spiral" />
            <path
              d={`M${ex} ${ey} A${NEXT_R * U} ${NEXT_R * U} 0 0 1 ${X(nextEnd[0])} ${Y(nextEnd[1])}`}
              className="gs-next"
            />
            <text
              x={X(nextEnd[0]) + 8}
              y={Y(nextEnd[1]) - 4}
              className="gs-hand gs-next-label"
            >
              {next}
            </text>
            <circle
              cx={X(now[0])}
              cy={Y(now[1])}
              r={9}
              className="gs-now-ring"
            />
            <circle cx={X(now[0])} cy={Y(now[1])} r={4.5} className="gs-now" />
            <text
              x={X(now[0]) - 4}
              y={Y(now[1]) - 23}
              textAnchor="middle"
              className="gs-hand gs-now-label"
            >
              now
            </text>
            <text x={X(-22)} y={Y(14.4)} className="gs-formula">
              r = φ
              <tspan dy={-7} className="gs-sup">
                2θ/π
              </tspan>
            </text>
          </g>

          {/* The numbers, over the spiral (their paper halo keeps them
              clear of it); the squares' own names carry them for screen
              readers. */}
          <g aria-hidden>
            {squares.map((s, i) => {
              const side = SIDES[i];
              if (side < 2) return null;
              const [qx, qy] = ORIGINS[i];
              return (
                <text
                  key={s.number}
                  x={X(qx + side) - 4}
                  y={Y(qy + side) - 4}
                  textAnchor="end"
                  className={side >= 8 ? "gs-num gs-num-big" : "gs-num"}
                >
                  {s.number}
                  {side === 21 && s.name ? ` · ${s.name}` : ""}
                </text>
              );
            })}
          </g>

          <circle cx={ex} cy={ey} r={4.5} className="gs-end" aria-hidden />
          <text x={ex + 10} y={ey + 22} className="gs-end-title">
            {end}
          </text>
          <text x={ex + 10} y={ey + 39} className="gs-end-note">
            {endNote}
          </text>
        </svg>

        <div
          role="tooltip"
          hidden={!open}
          className="gs-slip"
          style={slipStyle}
        >
          {open && (
            <>
              <span className="block text-ink">{squareTitle(open)}</span>
              {open.dates && (
                <span className="block text-graphite">{open.dates}</span>
              )}
              {squareNote(open) && (
                <span className="mt-0.5 block text-[0.8125rem] text-graphite">
                  {squareNote(open)}
                </span>
              )}
            </>
          )}
        </div>
      </div>

      <figcaption className="mt-3 text-[0.9375rem]">
        <span className="font-bold">Figure {number}.</span> One square per
        semester, smallest first. Filled = done, striped = now, empty = still to
        come.
      </figcaption>
    </figure>
  );
}

/*
 * What the curve is, for the curious: shown beside the figure in §3 (in
 * the text column, under the statements), always open.
 */
export function GoldenSpiralNote({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-label="What is this curve?"
      className={`gs-curve-note ${className}`}
    >
      <p>
        <b>The golden spiral.</b> Each square is as big as the two before it
        together: 1, 1, 2, 3, 5, 8, 13, 21, the <i>Fibonacci numbers</i>. Divide
        one by the one before and you get closer and closer to the{" "}
        <b>golden ratio</b>, φ = (1 + √5) / 2 ≈ 1.618. The spiral grows by φ
        every quarter turn.
      </p>
      <p className="mt-1 text-graphite">
        <i>Why here: every semester builds on the ones before it.</i>
      </p>
    </aside>
  );
}
