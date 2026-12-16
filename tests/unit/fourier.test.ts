import { describe, expect, it } from "vitest";
import { dft, normalise, resample, tipAt, type Point } from "@/lib/fourier";

// A unit circle sampled at 64 points.
const circle: Point[] = Array.from({ length: 64 }, (_, i) => {
  const a = (2 * Math.PI * i) / 64;
  return [Math.cos(a), Math.sin(a)];
});

describe("Fourier series", () => {
  it("a circle is a single spinning circle", () => {
    const cycles = dft(circle);
    const [biggest, next] = [...cycles].sort((a, b) => b.amp - a.amp);
    expect(biggest.amp).toBeCloseTo(1, 6);
    expect(next.amp).toBeCloseTo(0, 6);
  });

  it("with every circle, the tip retraces the points", () => {
    const cycles = dft(circle);
    for (const i of [0, 9, 33, 63]) {
      const t = (2 * Math.PI * i) / circle.length;
      const [x, y] = tipAt(cycles, t, cycles.length);
      expect(x).toBeCloseTo(circle[i][0], 6);
      expect(y).toBeCloseTo(circle[i][1], 6);
    }
  });

  it("resampling gives the asked number of points", () => {
    expect(resample(circle, 100)).toHaveLength(100);
  });

  it("normalising centres the drawing and fits it in [-1, 1]", () => {
    const moved = circle.map(([x, y]) => [3 * x + 5, 3 * y - 3] as Point);
    const n = normalise(moved);
    const xs = n.map(([x]) => x);
    const ys = n.map(([, y]) => y);
    expect(Math.min(...xs) + Math.max(...xs)).toBeCloseTo(0, 6);
    expect(Math.min(...ys) + Math.max(...ys)).toBeCloseTo(0, 6);
    expect(Math.max(...xs.map(Math.abs), ...ys.map(Math.abs))).toBeCloseTo(
      1,
      6,
    );
  });
});
