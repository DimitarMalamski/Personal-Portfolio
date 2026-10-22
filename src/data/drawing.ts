import type { Point } from "@/lib/fourier";

/*
 * The path the hero draws. This is a placeholder "DM" monogram; replace it
 * with points exported from /draw once Dimitar has drawn his own.
 *
 * `smooth: true` means the points are control points to be smoothed
 * (good for a few hand-picked points). Points recorded on /draw are already
 * dense, so they use `smooth: false`.
 */
export const heroDrawing: { points: Point[]; smooth: boolean } = {
  smooth: true,
  points: [
    [-0.9, 0.6],
    [-0.9, 0],
    [-0.9, -0.6],
    [-0.55, -0.62],
    [-0.27, -0.42],
    [-0.18, 0],
    [-0.27, 0.42],
    [-0.55, 0.6],
    [-0.85, 0.55],
    [-0.4, 0.62],
    [0.05, 0.6],
    [0.05, 0],
    [0.05, -0.6],
    [0.22, -0.2],
    [0.4, 0.15],
    [0.58, -0.2],
    [0.75, -0.6],
    [0.75, 0],
    [0.75, 0.6],
    [0.92, 0.8],
    [0.3, 0.88],
    [-0.4, 0.84],
    [-0.95, 0.75],
  ],
};
