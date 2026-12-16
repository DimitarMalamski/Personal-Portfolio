import { Fragment } from "react";
import type { PathEvent } from "@/data/path";
import {
  NOTE_SIZE,
  type PathLayout,
  type PlacedEvent,
} from "@/features/hero/pathGraphLayout";

/*
 * One drawing of Figure 0 (spec 0008) at one width: the curve over the
 * time axis, a dot and a two-line label per event, solid up to now and
 * dashed after it. PathGraph draws a few of these and shows the one that
 * fits the screen.
 */

export type Variant = {
  key: string;
  width: number;
  height: number;
  compact?: boolean;
  className: string;
};

/** Keep events a little short of their line's end, so they show in full. */
const at = (e: PlacedEvent) => Math.min(e.fraction, 0.96);

function EventLabel({ e }: { e: PlacedEvent<PathEvent> }) {
  const { event } = e;
  const textProps = { x: e.labelX, textAnchor: e.anchor };
  return (
    <>
      <text {...textProps} y={e.labelY} className="pg-title">
        {event.title}
      </text>
      <text {...textProps} y={e.labelY + NOTE_SIZE + 4} className="pg-note">
        {event.note}
        {event.links?.map((l, i) => (
          <Fragment key={`${i}-${l.text}`}>
            {i > 0 ? ", " : " "}
            <a href={l.href} className="pg-inline-link">
              {l.text}
            </a>
          </Fragment>
        ))}
      </text>
    </>
  );
}

export default function PathGraphSvg({
  layout,
  variant,
  id,
  title,
  desc,
  pinned,
}: {
  layout: PathLayout<PathEvent>;
  variant: Variant;
  id: string;
  title: string;
  desc: string;
  pinned: boolean;
}) {
  const { width: W, height: H, compact } = layout;
  const dotR = compact ? 3.5 : 5.5;
  const maskId = `${id}-future`;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`pg-svg ${compact ? "pg-compact" : ""} ${variant.className}`}
      style={{ "--pg-ar": (W / H).toFixed(4) } as React.CSSProperties}
      // The compact one is a picture (its list is under it); the others
      // hold the project links, so they stay a group.
      role={compact ? "img" : "group"}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-desc`}
    >
      <title id={`${id}-title`}>{title}</title>
      <desc id={`${id}-desc`}>{desc}</desc>

      <g aria-hidden className="pg-axis">
        <line
          x1={layout.x0}
          x2={layout.x1}
          y1={layout.axisY}
          y2={layout.axisY}
        />
        {layout.ticks.map((t) => (
          <Fragment key={t.year}>
            <line x1={t.x} x2={t.x} y1={layout.axisY} y2={layout.axisY + 6} />
            <text
              x={t.x}
              y={layout.axisY + (compact ? 19 : 24)}
              textAnchor="middle"
              className="pg-year"
            >
              {t.year}
            </text>
          </Fragment>
        ))}
      </g>

      {pinned && (
        <text
          aria-hidden
          x={layout.x0 + 4}
          y={compact ? 24 : 48}
          className="pg-hint"
        >
          scroll ↓
        </text>
      )}

      <g aria-hidden>
        {/* A luminance mask draws the dashed line: white shows, so these
            two values are a mask's, not colours. */}
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width={W}
          height={H}
        >
          <path
            d={layout.future}
            pathLength={1}
            className="pg-future-mask"
            stroke="white"
            fill="none"
          />
        </mask>
        <path d={layout.solid} pathLength={1} className="pg-solid" />
        <path
          d={layout.future}
          className="pg-future"
          mask={`url(#${maskId})`}
        />
      </g>

      {layout.events.map((e) => {
        const style = { "--at": at(e).toFixed(4) } as React.CSSProperties;
        const leaderFrom = e.side === "below" ? e.y + dotR : e.y - dotR;
        const mark = (
          <>
            <line
              x1={e.x}
              x2={e.x}
              y1={leaderFrom}
              y2={e.leaderY}
              className="pg-leader"
            />
            <circle cx={e.x} cy={e.y} r={dotR} className="pg-dot" />
          </>
        );
        const common = {
          className: "pg-event",
          "data-event": e.event.id,
          "data-future": e.future || undefined,
          style,
        };
        if (compact) {
          return (
            <g key={e.event.id} {...common} aria-hidden>
              {mark}
              <text
                x={e.labelX}
                y={e.labelY}
                textAnchor={e.anchor}
                className="pg-number"
              >
                {e.number}
              </text>
            </g>
          );
        }
        if (e.event.href) {
          return (
            <g key={e.event.id} {...common}>
              {/* Named by its visible label (label in name, WCAG 2.5.3). */}
              <a href={e.event.href} className="pg-link">
                <rect
                  className="pg-ring"
                  x={e.box.x - 5}
                  y={e.box.y - 4}
                  width={e.box.w + 10}
                  height={e.box.h + 8}
                  rx={3}
                />
                {mark}
                <EventLabel e={e} />
              </a>
            </g>
          );
        }
        return (
          <g key={e.event.id} {...common}>
            <g aria-hidden>{mark}</g>
            {e.event.links ? (
              <EventLabel e={e} />
            ) : (
              <g aria-hidden>
                <EventLabel e={e} />
              </g>
            )}
          </g>
        );
      })}

      {layout.now.shown && (
        <g aria-hidden className="pg-now-g">
          <circle
            cx={layout.now.x}
            cy={layout.now.y}
            r={compact ? 5 : 7}
            className="pg-now"
          />
          <text
            x={layout.now.labelX}
            y={layout.now.labelY}
            className="pg-now-label"
            fontSize={compact ? 19 : 24}
          >
            now
          </text>
        </g>
      )}
    </svg>
  );
}
