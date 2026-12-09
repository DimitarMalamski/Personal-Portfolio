import { heroDrawing } from "@/data/drawing";
import {
  catmullRom,
  dft,
  normalise,
  resample,
  tipAt,
  type Epicycle,
  type Point,
} from "@/lib/fourier";

/*
 * Dimitar's drawing (recorded on /draw) as a Fourier series, for the
 * generated link-preview image. The home page no longer draws it (spec
 * 0008).
 */

/** How many points the drawing is resampled to (= max number of circles). */
const POINTS = 320;
/** Resolution of the finished line. */
const SAMPLES = 900;

const heroCycles: Epicycle[] = dft(
  resample(
    normalise(
      heroDrawing.smooth
        ? catmullRom(heroDrawing.points, 16)
        : heroDrawing.points,
    ),
    POINTS,
  ),
);

/** Points along the finished line, drawn with the first `count` circles. */
function sampleHeroPath(count = POINTS, samples = SAMPLES): Point[] {
  return Array.from({ length: samples + 1 }, (_, i) =>
    tipAt(heroCycles, (i / samples) * 2 * Math.PI, count),
  );
}

/** The finished line as an SVG path in the drawing's [-1, 1] coordinates. */
export function heroPathD(count = POINTS, samples = SAMPLES) {
  return sampleHeroPath(count, samples)
    .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(4)} ${y.toFixed(4)}`)
    .join("");
}
