/*
 * Fourier epicycles: any closed drawing can be rebuilt by adding up spinning
 * circles. Each circle has a fixed size (amp), speed (freq) and starting
 * angle (phase); these come from the discrete Fourier transform of the path.
 */

export type Point = [number, number];

export type Epicycle = {
  freq: number;
  amp: number;
  phase: number;
};

/** Smooth closed curve through control points (Catmull–Rom spline). */
export function catmullRom(points: Point[], perSegment: number): Point[] {
  const out: Point[] = [];
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    for (let s = 0; s < perSegment; s++) {
      const t = s / perSegment;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 *
        (2 * b +
          (-a + c) * t +
          (2 * a - 5 * b + 4 * c - d) * t2 +
          (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  return out;
}

/**
 * Resample a closed path to `count` points spaced evenly along its length,
 * so fast and slow parts of a hand-drawn stroke get the same weight.
 */
export function resample(points: Point[], count: number): Point[] {
  const closed = [...points, points[0]];
  const lengths = [0];
  for (let i = 1; i < closed.length; i++) {
    const [x0, y0] = closed[i - 1];
    const [x1, y1] = closed[i];
    lengths.push(lengths[i - 1] + Math.hypot(x1 - x0, y1 - y0));
  }
  const total = lengths[lengths.length - 1];
  const out: Point[] = [];
  let j = 1;
  for (let k = 0; k < count; k++) {
    const target = (k / count) * total;
    while (j < lengths.length - 1 && lengths[j] < target) j++;
    const span = lengths[j] - lengths[j - 1] || 1;
    const u = (target - lengths[j - 1]) / span;
    const [x0, y0] = closed[j - 1];
    const [x1, y1] = closed[j];
    out.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * u]);
  }
  return out;
}

/** Centre the path on (0, 0) and scale it to fit inside [-1, 1]. */
export function normalise(points: Point[]): Point[] {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const half =
    Math.max(
      Math.max(...xs) - Math.min(...xs),
      Math.max(...ys) - Math.min(...ys),
    ) / 2 || 1;
  return points.map(([x, y]) => [(x - cx) / half, (y - cy) / half]);
}

/** Discrete Fourier transform of the path, biggest circles first. */
export function dft(points: Point[]): Epicycle[] {
  const n = points.length;
  const result: Epicycle[] = [];
  for (let k = 0; k < n; k++) {
    let re = 0;
    let im = 0;
    for (let m = 0; m < n; m++) {
      const angle = (-2 * Math.PI * k * m) / n;
      const [x, y] = points[m];
      re += x * Math.cos(angle) - y * Math.sin(angle);
      im += x * Math.sin(angle) + y * Math.cos(angle);
    }
    re /= n;
    im /= n;
    result.push({
      freq: k <= n / 2 ? k : k - n,
      amp: Math.hypot(re, im),
      phase: Math.atan2(im, re),
    });
  }
  return result.sort((a, b) => b.amp - a.amp);
}

/** Tip of the last circle at time t (0 … 2π), using the first `count` circles. */
export function tipAt(cycles: Epicycle[], t: number, count: number): Point {
  let x = 0;
  let y = 0;
  for (let i = 0; i < count; i++) {
    const c = cycles[i];
    const angle = c.freq * t + c.phase;
    x += c.amp * Math.cos(angle);
    y += c.amp * Math.sin(angle);
  }
  return [x, y];
}
