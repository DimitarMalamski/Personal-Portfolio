import { Fragment } from "react";
import PathGraphPin from "@/features/hero/PathGraphPin";
import { pathNote, type PathEvent } from "@/data/path";
import {
  layoutPath,
  monthYear,
  NOTE_SIZE,
  type PathLayout,
  type PlacedEvent,
} from "@/features/hero/pathGraphLayout";

/*
 * Figure 0 (spec 0008): the path from SoftUni to a degree,
 * as a curve that rises over a time axis, with a dot and a two-line label
 * per event. Solid up to now, dashed after it; future events have open
 * dots. "now" is worked out when the page is built.
 *
 * The figure is drawn at a few widths (a compact one with numbers for
 * phones, then one per breakpoint) so its text stays near its real size;
 * only the one for the screen shows. From tablets up, with motion, it is
 * pinned and draws itself as the page scrolls (PathGraphPin); otherwise
 * it is complete.
 */

type Variant = {
  key: string;
  width: number;
  height: number;
  compact?: boolean;
  className: string;
};

type Size = "sm" | "md" | "lg" | "xl";

/* The compact one for phones; from tablets up, the one nearest the figure's
   own width (a container query), so its text shows at about its real size:
   660 below 700px, 760 up to 860px, 960 up to 1120px, 1180 above. The
   first one used also shows on any narrower tablet. */
const COMPACT: Variant = {
  key: "s",
  width: 360,
  height: 300,
  compact: true,
  className: "md:hidden",
};
const WIDE: Record<
  Size,
  { key: string; width: number; height: number; show: string }
> = {
  sm: { key: "t", width: 660, height: 480, show: "md:block" },
  md: { key: "m", width: 760, height: 480, show: "@min-[700px]:block" },
  lg: { key: "l", width: 960, height: 480, show: "@min-[860px]:block" },
  xl: { key: "x", width: 1180, height: 480, show: "@min-[1120px]:block" },
};
const HIDE: Record<Size, string> = {
  sm: "md:hidden",
  md: "@min-[700px]:hidden",
  lg: "@min-[860px]:hidden",
  xl: "@min-[1120px]:hidden",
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

function Graph({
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

export default function PathGraph({
  events,
  from,
  to,
  now,
  number,
  caption,
  title,
  pinned = false,
  sizes = ["sm", "md", "lg", "xl"],
  id = "path-graph",
  className = "",
}: {
  events: PathEvent[];
  /** First and last January on the time axis. */
  from: number;
  to: number;
  /** Today as a decimal year, worked out when the page is built. */
  now: number;
  number: string;
  caption: React.ReactNode;
  /** The figure's name for screen readers. */
  title: string;
  /** Pin it and draw it with scroll (tablets up, with motion). */
  pinned?: boolean;
  /** The labelled versions to use from tablets up; the widest fills the rest. */
  sizes?: Size[];
  id?: string;
  className?: string;
}) {
  const sorted = [...events]
    .sort((a, b) => a.at - b.at)
    .map((e) => ({ ...e, noteText: pathNote(e) }));
  const desc = `A curve rising from ${from} to ${to}, solid up to now (${monthYear(now)}) and dashed after it, with ${sorted.length} events: ${sorted
    .map((e) => `${e.title}, ${pathNote(e)}`)
    .join("; ")}.`;

  // From tablets up: the given sizes, each shown from its width; the last
  // one also covers every wider figure.
  const wide = sizes.map((s, i): Variant => {
    const { show: from, ...v } = WIDE[s];
    const show = i === 0 ? "md:block" : from;
    const next = sizes[i + 1];
    return {
      ...v,
      className: `hidden ${show} ${next ? HIDE[next] : ""}`.trim(),
    };
  });
  const variants = [COMPACT, ...wide];

  return (
    <div
      className={`path-graph @container ${className}`}
      data-now={now.toFixed(3)}
    >
      <PathGraphPin pinned={pinned}>
        <div className="pg-stick">
          <figure className="pg-figure">
            {variants.map((v) => (
              <Graph
                key={v.key}
                variant={v}
                id={`${id}-${v.key}`}
                title={title}
                desc={desc}
                pinned={pinned}
                layout={layoutPath({
                  events: sorted,
                  from,
                  to,
                  now,
                  width: v.width,
                  height: v.height,
                  compact: v.compact,
                })}
              />
            ))}
            <figcaption className="pg-caption mt-3 text-[0.9375rem]">
              <span className="font-bold">Figure {number}.</span> {caption}
            </figcaption>
          </figure>
        </div>
      </PathGraphPin>

      {/* Phones: the events in words, under the numbered figure. */}
      <ol className="pg-list mt-5 space-y-1.5 text-[0.9375rem] md:hidden">
        {sorted.map((e, i) => (
          <li
            key={e.id}
            className="grid grid-cols-[1.75rem_1fr] items-baseline"
          >
            <span className="tabular text-graphite">{i + 1}.</span>
            <span>
              {e.href ? (
                <a href={e.href} className="pg-list-link">
                  {e.title}
                </a>
              ) : (
                e.title
              )}
              <span className="text-graphite">
                : {e.note}
                {e.links?.map((l, j) => (
                  <Fragment key={`${j}-${l.text}`}>
                    {j > 0 ? ", " : " "}
                    <a href={l.href} className="pg-list-link">
                      {l.text}
                    </a>
                  </Fragment>
                ))}
              </span>
            </span>
          </li>
        ))}
      </ol>
      {/* Tablets up: the same, for screen readers only (the labels show). */}
      <ol className="sr-only hidden md:block">
        {sorted.map((e) => (
          <li key={e.id}>
            {e.title}: {pathNote(e)}
            {e.at > now ? " (still to come)" : ""}
          </li>
        ))}
      </ol>
    </div>
  );
}
