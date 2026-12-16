/*
 * The geometry of the path graph (Figure 0, spec 0008), worked out when the
 * page is built: a smooth S-curve over a time axis, a dot per event and its
 * label, placed so that no label covers another label, a dot, a leader or
 * the curve. Pure functions; the component only draws the result.
 *
 * Text widths are estimated from STIX Two Text's letter widths, with a
 * little room to spare, so the placement works without measuring.
 */

export type GraphEventInput = {
  id: string;
  at: number;
  title: string;
  note: string;
  /** The second line as it reads, if more than `note` (for its width). */
  noteText?: string;
};

type Box = { x: number; y: number; w: number; h: number };

export type PlacedEvent<E extends GraphEventInput = GraphEventInput> = {
  event: E;
  /** 1-based, in time order: the number on the dot in the compact layout. */
  number: number;
  x: number;
  y: number;
  future: boolean;
  /** Where along its line (solid or dashed) the event sits, 0 to 1. */
  fraction: number;
  side: "above" | "below";
  anchor: "start" | "middle" | "end";
  /** The text's x (by the anchor) and its first baseline. */
  labelX: number;
  labelY: number;
  /** Where the leader line from the dot ends. */
  leaderY: number;
  box: Box;
};

export type PathLayout<E extends GraphEventInput = GraphEventInput> = {
  width: number;
  height: number;
  compact: boolean;
  axisY: number;
  x0: number;
  x1: number;
  ticks: { x: number; year: number }[];
  /** The curve up to now (solid) and after it (dashed); either may be empty. */
  solid: string;
  future: string;
  now: { x: number; y: number; labelX: number; labelY: number; shown: boolean };
  events: PlacedEvent<E>[];
};

/** Type sizes in the figure's own units (about pixels at full size). */
const TITLE_SIZE = 15;
export const NOTE_SIZE = 13;
const NUMBER_SIZE = 13;
const NOW_SIZE = 24;

/** Rough advance widths of STIX Two Text, in em. */
function charWidth(c: string) {
  if (c === " ") return 0.25;
  if (/[il.,:;'’!|]/.test(c)) return 0.28;
  if (/[jtfr()\-]/.test(c)) return 0.35;
  if (/[mw]/.test(c)) return 0.75;
  if (/[a-z]/.test(c)) return 0.5;
  if (/[0-9]/.test(c)) return 0.5;
  if (/[IJ]/.test(c)) return 0.38;
  if (/[MW]/.test(c)) return 0.9;
  if (/[A-Z]/.test(c)) return 0.68;
  return 0.55;
}

function textWidth(text: string, size: number) {
  let em = 0;
  for (const c of text) em += charWidth(c);
  return em * size * 1.05;
}

const overlaps = (a: Box, b: Box, pad = 0) =>
  a.x - pad < b.x + b.w &&
  b.x < a.x + a.w + pad &&
  a.y - pad < b.y + b.h &&
  b.y < a.y + a.h + pad;

export function layoutPath<E extends GraphEventInput>({
  events,
  from,
  to,
  now,
  width,
  height,
  compact = false,
}: {
  events: E[];
  /** First and last January on the axis. */
  from: number;
  to: number;
  now: number;
  width: number;
  height: number;
  /** Numbers on the dots instead of labels (phones). */
  compact?: boolean;
}): PathLayout<E> {
  // Time runs a little past the first and last January, so the last event
  // (June) and the year labels at the ends fit.
  const a = from - 0.15;
  const b = to + 0.75;
  const pad = compact ? 12 : 16;
  const x0 = pad;
  const x1 = width - pad;
  const X = (v: number) => x0 + ((v - a) / (b - a)) * (x1 - x0);

  const axisY = height - (compact ? 30 : 40);
  const bottom = axisY - (compact ? 16 : 24);
  const top = compact ? 34 : 86;
  // A logistic S-curve, steepest a little past the middle, stretched so it
  // runs from bottom left to top right. Its height has no units: it only
  // shows growth.
  const steep = 8.3 / (b - a);
  const centre = a + 0.6 * (b - a);
  const L = (v: number) => 1 / (1 + Math.exp(-steep * (v - centre)));
  const g = (v: number) => (L(v) - L(a)) / (L(b) - L(a));
  const Y = (v: number) => bottom - g(v) * (bottom - top);

  const nowAt = Math.min(Math.max(now, a), b);
  const STEP = 0.02;
  const sample = (s: number, e: number) => {
    const pts: [number, number][] = [];
    if (e <= s) return pts;
    for (let v = s; v < e; v += STEP) pts.push([X(v), Y(v)]);
    pts.push([X(e), Y(e)]);
    return pts;
  };
  const solidPts = sample(a, nowAt);
  const futurePts = sample(nowAt, b);

  // The drawn line: cubic Béziers that follow the curve's own slope, a few
  // per year, so the page stays light (the fine points above are only for
  // measuring).
  const dX = (x1 - x0) / (b - a);
  const dY = (v: number) => {
    const l = L(v);
    return (-(bottom - top) * steep * l * (1 - l)) / (L(b) - L(a));
  };
  const f = (n: number) => n.toFixed(1);
  const d = (s: number, e: number) => {
    if (e <= s) return "";
    const n = Math.max(1, Math.ceil((e - s) / 0.4));
    const h = (e - s) / n;
    let out = `M${f(X(s))} ${f(Y(s))}`;
    for (let i = 0; i < n; i++) {
      const v0 = s + i * h;
      const v1 = v0 + h;
      out +=
        `C${f(X(v0) + (h / 3) * dX)} ${f(Y(v0) + (h / 3) * dY(v0))} ` +
        `${f(X(v1) - (h / 3) * dX)} ${f(Y(v1) - (h / 3) * dY(v1))} ` +
        `${f(X(v1))} ${f(Y(v1))}`;
    }
    return out;
  };

  // How far along a line (0 to 1) the point at time v lies.
  const lengthTo = (pts: [number, number][], upTo: number) => {
    let total = 0;
    let at = 0;
    for (let i = 1; i < pts.length; i++) {
      const seg = Math.hypot(
        pts[i][0] - pts[i - 1][0],
        pts[i][1] - pts[i - 1][1],
      );
      if (pts[i][0] <= upTo + 1e-6) at += seg;
      total += seg;
    }
    return total ? at / total : 1;
  };

  // Things labels must keep clear of: the curve, every dot and leader.
  const curve = [...solidPts, ...futurePts].filter((_, i) => i % 2 === 0);
  const taken: Box[] = [];
  const dotR = compact ? 3.5 : 5.5;
  const sorted = [...events].sort((p, q) => p.at - q.at);
  for (const e of sorted) {
    const x = X(e.at);
    const y = Y(e.at);
    taken.push({
      x: x - dotR - 2,
      y: y - dotR - 2,
      w: 2 * dotR + 4,
      h: 2 * dotR + 4,
    });
  }
  const clearOfCurve = (bx: Box) =>
    !curve.some(([cx, cy]) => overlaps(bx, { x: cx, y: cy, w: 0, h: 0 }, 3));
  const fits = (bx: Box, below: boolean) =>
    bx.x >= 0 &&
    bx.x + bx.w <= width &&
    bx.y >= 0 &&
    (!below || bx.y + bx.h <= axisY - 6) &&
    clearOfCurve(bx) &&
    !taken.some((t) => overlaps(bx, t, 3));

  // "now": right of its dot, just under the curve, or the first place
  // nearby that is free.
  const nx = X(nowAt);
  const ny = Y(nowAt);
  const nowW = textWidth("now", NOW_SIZE) * 0.62;
  const nowH = NOW_SIZE * 0.62;
  const nowSpots = [
    [nx + 10, ny + 14],
    [nx - 8 - nowW, ny + 20],
    [nx + 12, ny + 28],
    [nx - 4 - nowW, ny - 10],
  ];
  const nowShown = now >= a && now <= b;
  let nowLabel = nowSpots[0];
  if (nowShown) {
    for (const [lx, ly] of nowSpots) {
      const bx = { x: lx, y: ly - nowH, w: nowW, h: nowH + 2 };
      if (fits(bx, false)) {
        nowLabel = [lx, ly];
        break;
      }
    }
    taken.push({ x: nx - 8, y: ny - 8, w: 16, h: 16 });
    taken.push({ x: nowLabel[0], y: nowLabel[1] - nowH, w: nowW, h: nowH + 2 });
  }

  const placed = sorted.map((e, i) => {
    const x = X(e.at);
    const y = Y(e.at);
    const future = e.at > now;
    const fraction = future ? lengthTo(futurePts, x) : lengthTo(solidPts, x);
    let below = i % 2 === 1;
    const w = compact
      ? textWidth(String(i + 1), NUMBER_SIZE)
      : Math.max(
          textWidth(e.title, TITLE_SIZE),
          textWidth(e.noteText ?? e.note, NOTE_SIZE),
        );
    const h = compact ? 11 : 33;
    const anchors: PlacedEvent["anchor"][] =
      i === 0
        ? ["start", "middle"]
        : i === sorted.length - 1
          ? ["end", "middle"]
          : ["middle", "start", "end"];
    const leads = compact ? [6, 14, 24, 34] : [16, 30, 46, 62, 78];

    const boxFor = (anchor: PlacedEvent["anchor"], lead: number): Box => {
      const left =
        anchor === "start" ? x - 4 : anchor === "end" ? x + 4 - w : x - w / 2;
      const yTop = below ? y + lead + 2 : y - lead - 2 - h;
      return { x: left, y: yTop, w, h };
    };

    // Alternate above and below; if the usual side has no room, the other.
    const preferred = below;
    let choice: { anchor: PlacedEvent["anchor"]; lead: number } | null = null;
    for (const side of [preferred, !preferred]) {
      below = side;
      for (const lead of leads) {
        for (const anchor of anchors) {
          if (fits(boxFor(anchor, lead), below)) {
            choice = { anchor, lead };
            break;
          }
        }
        if (choice) break;
      }
      if (choice) break;
    }
    if (!choice) {
      below = preferred;
      choice = { anchor: anchors[0], lead: leads[0] };
    }
    const box = boxFor(choice.anchor, choice.lead);
    taken.push(box);
    // The leader, so later labels keep clear of it.
    const leaderY = below ? box.y - 2 : box.y + box.h + 2;
    taken.push({
      x: x - 1,
      y: Math.min(y, leaderY),
      w: 2,
      h: Math.abs(leaderY - y),
    });

    const labelX =
      choice.anchor === "start" ? x - 4 : choice.anchor === "end" ? x + 4 : x;
    // First baseline: the title's (or the number's) cap height below the top.
    const labelY = box.y + (compact ? 10 : 11);
    return {
      event: e,
      number: i + 1,
      x,
      y,
      future,
      fraction,
      side: below ? "below" : "above",
      anchor: choice.anchor,
      labelX,
      labelY,
      leaderY,
      box,
    } satisfies PlacedEvent<E>;
  });

  const ticks = [];
  for (let year = from; year <= to; year++) ticks.push({ x: X(year), year });

  return {
    width,
    height,
    compact,
    axisY,
    x0,
    x1,
    ticks,
    solid: d(a, nowAt),
    future: d(nowAt, b),
    now: {
      x: nx,
      y: ny,
      labelX: nowLabel[0],
      labelY: nowLabel[1],
      shown: nowShown,
    },
    events: placed,
  };
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** A decimal year in words: 2026.94 is "December 2026". */
export function monthYear(v: number) {
  const year = Math.floor(v);
  const month = Math.min(11, Math.floor((v - year) * 12 + 1e-6));
  return `${MONTHS[month]} ${year}`;
}
