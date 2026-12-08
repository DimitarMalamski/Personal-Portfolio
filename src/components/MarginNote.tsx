/*
 * A note scribbled in the right-hand margin with a hand-drawn arrow, like
 * in a real notebook. Purely decorative (hidden from screen readers) and
 * only shown on wide screens, where the margin has room. The arrow draws
 * itself when the note scrolls into view (see InkReveal).
 *
 * Place it inside a `relative` element; it sits just right of that element.
 * With `free`, it sits wherever `style` puts it instead (used inside a
 * figure that scrolls, so the note moves with what it points at).
 */

type Arrow = "left" | "down-left" | "up-left";

const arrows: Record<Arrow, { w: number; h: number; body: string; head: string }> = {
  // Points back at the text to its left.
  left: {
    w: 58,
    h: 30,
    body: "M55 13 C 40 3, 20 4, 5 17",
    head: "M13 19 L5 17 L8 9",
  },
  // Points down and left, at something below the note.
  "down-left": {
    w: 60,
    h: 48,
    body: "M48 3 C 54 22, 40 38, 9 42",
    head: "M17 36 L9 42 L17 47",
  },
  // Points up and left, at something above the note.
  "up-left": {
    w: 60,
    h: 48,
    body: "M48 45 C 54 26, 40 10, 9 6",
    head: "M17 12 L9 6 L17 1",
  },
};

export default function MarginNote({
  children,
  arrow = "left",
  className = "top-0",
  free = false,
  style,
}: {
  children: React.ReactNode;
  arrow?: Arrow;
  className?: string;
  free?: boolean;
  style?: React.CSSProperties;
}) {
  const a = arrows[arrow];
  const svg = (
    <svg
      width={a.w}
      height={a.h}
      viewBox={`0 0 ${a.w} ${a.h}`}
      className="shrink-0"
    >
      {[a.body, a.head].map((d) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );

  return (
    <span
      aria-hidden
      data-ink
      style={style}
      className={`margin-note ink-draw pointer-events-none absolute hidden w-44 ${
        free ? "md:flex" : "left-[calc(100%+1.25rem)] xl:flex"
      } ${
        arrow === "left" ? "items-start gap-1" : "flex-col"
      } ${className}`}
    >
      {arrow !== "down-left" && svg}
      <span className="note-text block">{children}</span>
      {arrow === "down-left" && svg}
    </span>
  );
}
