/*
 * Pen doodles in the left margin, below the statement labels, so the
 * notebook is written on both sides. Decorative (hidden from screen
 * readers), large screens only, and drawn on once as they scroll in.
 *
 * Place inside a `relative` element in the text column; the doodle hangs
 * in the margin to its left, like the labels do.
 */

const hand = {
  fontFamily: "var(--font-hand), cursive",
  fontSize: 19,
} as const;

/** §1: art ∩ math, with me in the overlap. */
function Venn() {
  return (
    <svg viewBox="0 0 160 124" width={160} height={124}>
      <g fill="none" stroke="var(--pen)" strokeWidth={1.6} strokeLinecap="round">
        <path
          pathLength={1}
          d="M60 28 C 34 26, 22 52, 28 76 C 34 98, 66 104, 82 86 C 96 68, 90 32, 58 28"
        />
        <path
          pathLength={1}
          d="M100 30 C 74 24, 64 50, 70 74 C 76 98, 110 102, 126 84 C 142 64, 128 34, 98 30"
        />
        <path pathLength={1} stroke="var(--margin)" d="M80 70 C 78 84, 80 96, 82 104" />
      </g>
      <circle cx={80} cy={66} r={3.5} fill="var(--margin)" />
      <text x={20} y={20} fill="var(--pen)" style={hand}>
        art
      </text>
      <text x={112} y={20} fill="var(--pen)" style={hand}>
        math
      </text>
      <text x={72} y={121} fill="var(--margin)" style={hand}>
        me
      </text>
    </svg>
  );
}

/** §3: the curve so far, then a dashed guess at what comes next. */
function Curve() {
  return (
    <svg viewBox="0 -14 160 136" width={160} height={136}>
      <g fill="none" stroke="var(--graphite)" strokeWidth={1.3} strokeLinecap="round">
        <path pathLength={1} d="M14 108 L 150 107" />
        <path pathLength={1} d="M14 108 L 15 8" />
      </g>
      <g fill="none" stroke="var(--pen)" strokeWidth={1.8} strokeLinecap="round">
        <path pathLength={1} d="M18 102 C 40 96, 58 84, 74 68 C 86 56, 94 48, 104 40" />
        {/* The future, dashed by hand. */}
        <path pathLength={1} d="M110 36 L 116 32" />
        <path pathLength={1} d="M121 28 L 127 24" />
        <path pathLength={1} d="M132 20 L 138 16" />
      </g>
      <circle cx={104} cy={40} r={3.5} fill="var(--margin)" />
      <text x={100} y={60} fill="var(--margin)" style={hand}>
        now
      </text>
      <text x={60} y={4} fill="var(--pen)" style={hand}>
        TU Delft?
      </text>
    </svg>
  );
}

/** §4: a paper plane looping off toward the reader's inbox. */
function Plane() {
  return (
    <svg viewBox="0 0 160 124" width={160} height={124}>
      <g
        fill="none"
        stroke="var(--pen)"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          pathLength={1}
          d="M10 110 C 30 106, 46 92, 42 77 C 38 62, 18 66, 24 81 C 31 98, 74 90, 96 66 C 106 55, 112 48, 118 43"
        />
        <path pathLength={1} d="M116 42 L 154 18 L 136 52 Z" />
        <path pathLength={1} d="M154 18 L 129 41 L 131 53" />
      </g>
      <text x={60} y={118} fill="var(--pen)" style={hand}>
        say hi
      </text>
    </svg>
  );
}

const doodles = { venn: Venn, curve: Curve, plane: Plane };

export default function MarginDoodle({
  kind,
  className = "top-12",
}: {
  kind: keyof typeof doodles;
  className?: string;
}) {
  const Doodle = doodles[kind];
  return (
    <span
      aria-hidden
      data-ink
      className={`ink-draw pointer-events-none absolute right-full mr-12 hidden w-[6.5rem] lg:block [&>svg]:h-auto [&>svg]:w-full ${className}`}
    >
      <Doodle />
    </span>
  );
}
