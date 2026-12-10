import PathEventList from "@/features/hero/PathEventList";
import PathGraphPin from "@/features/hero/PathGraphPin";
import PathGraphSvg, { type Variant } from "@/features/hero/PathGraphSvg";
import { pathNote, type PathEvent } from "@/data/path";
import { layoutPath, monthYear } from "@/features/hero/pathGraphLayout";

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
              <PathGraphSvg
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
            <figcaption className="pg-caption mt-3 text-small">
              <span className="font-bold">Figure {number}.</span> {caption}
            </figcaption>
          </figure>
        </div>
      </PathGraphPin>

      <PathEventList events={sorted} now={now} />
    </div>
  );
}
