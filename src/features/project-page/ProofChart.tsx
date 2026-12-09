"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectChart } from "@/data/projects";

const H = 280;
const LEFT = 48;
const TOP = 16;
const MIN = 0.4;
const MAX = 1;

// Series 1 is the reference (dashed), series 2 the one the story is about.
const styles = [
  { color: "var(--chart-1)", dash: "6 5" },
  { color: "var(--chart-2)", dash: undefined },
];

const pct = (v: number) => `${(v * 100).toFixed(1).replace(/\.0$/, "")}%`;

export default function ProofChart({
  chart,
  number = "2",
}: {
  chart: ProjectChart;
  /** The figure number in the caption. */
  number?: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  // The SVG is drawn at its real pixel width, so text stays 12px on phones.
  const [W, setW] = useState(600);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) =>
      setW(Math.round(entry.contentRect.width)),
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  // Narrow screens drop the end-of-line labels (the legend names the lines)
  // and put every other step name on a second row.
  const compact = W < 480;
  const RIGHT = compact ? 12 : 150;
  const BOTTOM = compact ? 60 : 44;
  const PW = W - LEFT - RIGHT;
  const PH = H - TOP - BOTTOM;
  const n = chart.steps.length;
  const x = (i: number) => LEFT + (i * PW) / (n - 1);
  const y = (v: number) => TOP + ((MAX - v) / (MAX - MIN)) * PH;
  const gridValues = [0.4, 0.6, 0.8, 1];

  return (
    <figure className="my-8">
      {/* Legend */}
      <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem] text-ink">
        {chart.series.map((s, i) => (
          <li key={s.name} className="flex items-center gap-2">
            <svg width="28" height="10" aria-hidden>
              <line
                x1="2"
                x2="26"
                y1="5"
                y2="5"
                stroke={styles[i].color}
                strokeWidth="2"
                strokeDasharray={styles[i].dash}
              />
            </svg>
            {s.name}
          </li>
        ))}
      </ul>

      <div ref={boxRef} className="mt-2 w-full">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          // A fixed height, so the page does not jump by a few pixels while
          // the width is measured again (for example as a scrollbar comes
          // or goes).
          height={H}
          className="tabular block w-full"
          // A group, not one image: each step below is its own focusable
          // point with a label, which an image role would hide.
          role="group"
          aria-label={chart.title}
          onMouseLeave={() => setActive(null)}
        >
          {/* Grid and y-axis labels */}
          {gridValues.map((v) => (
            <g key={v}>
              <line
                x1={LEFT}
                x2={LEFT + PW}
                y1={y(v)}
                y2={y(v)}
                stroke="var(--rule)"
                strokeDasharray={v === MIN ? undefined : "2 4"}
              />
              <text
                x={LEFT - 10}
                y={y(v) + 4}
                textAnchor="end"
                fontSize={12}
                fill="var(--graphite)"
              >
                {v * 100}%
              </text>
            </g>
          ))}

          {/* Step labels */}
          {chart.steps.map((step, i) => (
            <text
              key={step}
              x={x(i)}
              y={H - BOTTOM + 24 + (compact && i % 2 ? 16 : 0)}
              textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"}
              fontSize={12}
              fill="var(--graphite)"
            >
              {step}
            </text>
          ))}

          {/* Crosshair */}
          {active !== null && (
            <line
              x1={x(active)}
              x2={x(active)}
              y1={TOP}
              y2={TOP + PH}
              stroke="var(--graphite)"
              strokeWidth={1}
            />
          )}

          {/* Lines and markers */}
          {chart.series.map((s, si) => (
            <g key={s.name}>
              <polyline
                points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
                fill="none"
                stroke={styles[si].color}
                strokeWidth={2}
                strokeDasharray={styles[si].dash}
                strokeLinejoin="round"
              />
              {s.values.map((v, i) => (
                <circle
                  key={i}
                  cx={x(i)}
                  cy={y(v)}
                  r={active === i ? 6 : 4.5}
                  fill={styles[si].color}
                  stroke="var(--paper)"
                  strokeWidth={2}
                />
              ))}
              {/* Direct label at the end of each line */}
              {!compact && (
                <text
                  x={x(n - 1) + 12}
                  y={y(s.values[n - 1]) + 4}
                  fontSize={12}
                  fill="var(--ink)"
                >
                  {s.name} {pct(s.values[n - 1])}
                </text>
              )}
            </g>
          ))}

          {/* Tooltip */}
          {active !== null && (
            <g
              transform={`translate(${Math.min(x(active) + 10, LEFT + PW - 150)}, ${TOP + 4})`}
              pointerEvents="none"
            >
              <rect
                width={150}
                height={62}
                rx={6}
                fill="var(--paper)"
                stroke="var(--rule)"
              />
              <text
                x={10}
                y={20}
                fontSize={12}
                fontWeight={600}
                fill="var(--ink)"
              >
                {chart.steps[active]}
              </text>
              {chart.series.map((s, si) => (
                <text
                  key={s.name}
                  x={10}
                  y={38 + si * 16}
                  fontSize={12}
                  fill="var(--ink)"
                >
                  <tspan fill={styles[si].color}>● </tspan>
                  {s.name}: {pct(s.values[active])}
                </text>
              ))}
            </g>
          )}

          {/* Hover and focus targets, wider than the marks */}
          {chart.steps.map((step, i) => (
            <rect
              key={step}
              x={x(i) - PW / (n - 1) / 2}
              y={TOP}
              width={PW / (n - 1)}
              height={PH}
              fill="transparent"
              tabIndex={0}
              role="img"
              aria-label={`${step}: ${chart.series
                .map((s) => `${s.name} ${pct(s.values[i])}`)
                .join(", ")}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="outline-none"
            />
          ))}
        </svg>
      </div>

      <figcaption className="mt-3 text-[0.9375rem]">
        <span className="font-bold">Figure {number}.</span> {chart.title}.{" "}
        <span className="text-graphite">{chart.caption}</span> {chart.takeaway}
      </figcaption>

      <details className="mt-2 text-[0.9375rem]">
        <summary className="cursor-pointer text-graphite hover:text-ink">
          Show the numbers
        </summary>
        <table className="tabular mt-3 w-full text-left">
          <thead className="text-graphite">
            <tr>
              <th className="py-1 pr-4 font-normal">Step</th>
              {chart.series.map((s) => (
                <th key={s.name} className="py-1 pr-4 font-normal">
                  {s.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {chart.steps.map((step, i) => (
              <tr key={step} className="border-t border-rule">
                <td className="py-1 pr-4">{step}</td>
                {chart.series.map((s) => (
                  <td key={s.name} className="py-1 pr-4">
                    {pct(s.values[i])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
