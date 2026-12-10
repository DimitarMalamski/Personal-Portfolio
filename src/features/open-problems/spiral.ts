/*
 * The golden spiral's geometry (§3, spec 0006) and the words for each
 * square, apart from the drawing so they can be read and tested on their
 * own. Fibonacci units are turned into SVG units by X and Y.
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
export const SIDES = [1, 1, 2, 3, 5, 8, 13, 21];
export const ORIGINS: [number, number][] = [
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
export const ARCS: [number, number][][] = [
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
export const START = [180, 270, 0, 90, 180, 270, 0, 90];

// The next square (34) would sit above square 8; its arc is centred here.
export const NEXT_CENTRE: [number, number] = [10, -5];
export const NEXT_R = 34;
export const NEXT_TO = 200;

export const U = 12;
const X0 = -24.6;
const Y0 = -18.6;
export const WIDTH = Math.round(35.2 * U);
export const HEIGHT = Math.round(35.3 * U);
export const X = (v: number) => +((v - X0) * U).toFixed(1);
export const Y = (v: number) => +((v - Y0) * U).toFixed(1);

export function pointOn(
  c: [number, number],
  r: number,
  deg: number,
): [number, number] {
  const a = (deg * Math.PI) / 180;
  return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
}

export function spiralPath() {
  return SIDES.map((s, i) => {
    const [from, to] = ARCS[i];
    const move = i === 0 ? `M${X(from[0])} ${Y(from[1])} ` : "";
    return `${move}A${s * U} ${s * U} 0 0 1 ${X(to[0])} ${Y(to[1])}`;
  }).join(" ");
}

/** "Semester 2: Software" */
export function squareTitle(s: SpiralSquare) {
  return `Semester ${s.number}${s.name ? `: ${s.name}` : ""}`;
}

/** The slip's last line: projects, "still to come", "(now)". */
export function squareNote(s: SpiralSquare) {
  const what = s.projects.length
    ? s.projects.join(", ")
    : s.state === "later"
      ? "still to come"
      : "";
  if (s.state !== "now") return what;
  return what ? `${what} (now)` : "now";
}

export function squareLabel(s: SpiralSquare) {
  const parts = [squareTitle(s), s.dates, s.projects.join(", ")];
  parts.push(
    s.state === "done" ? "Done" : s.state === "now" ? "Now" : "Still to come",
  );
  return parts.filter(Boolean).join(". ") + ".";
}
