"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { dft, normalise, resample, tipAt, type Point } from "@/lib/fourier";

const WIDTH = 1000;
const HEIGHT = 750;
/** Number of points saved, which is also the maximum number of circles. */
const SAVED_POINTS = 400;
const VIEW = 1.12;

const toPath = (points: Point[]) =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("");

const round = (n: number) => Math.round(n * 1000) / 1000;

type Status =
  | { kind: "idle" }
  | { kind: "saving" }
  | { kind: "saved" }
  | { kind: "error"; message: string };

export default function DrawPad() {
  const padRef = useRef<SVGSVGElement>(null);
  const [strokes, setStrokes] = useState<Point[][]>([]);
  const [active, setActive] = useState<Point[] | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoOpacity, setPhotoOpacity] = useState(0.35);
  const [circles, setCircles] = useState(120);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  useEffect(() => {
    return () => {
      if (photo) URL.revokeObjectURL(photo);
    };
  }, [photo]);

  // All strokes joined in the order they were drawn, normalised and evenly
  // spaced. This is exactly what gets saved for the hero.
  const points = useMemo(() => {
    const joined = strokes.flat();
    if (joined.length < 3) return null;
    return resample(normalise(joined), SAVED_POINTS).map(
      ([x, y]) => [round(x), round(y)] as Point,
    );
  }, [strokes]);

  const cycles = useMemo(() => (points ? dft(points) : null), [points]);

  const preview = useMemo(() => {
    if (!cycles) return null;
    const count = Math.min(circles, cycles.length);
    return Array.from({ length: 601 }, (_, i) =>
      tipAt(cycles, (i / 600) * 2 * Math.PI, count),
    );
  }, [cycles, circles]);

  const toPad = (e: React.PointerEvent): Point => {
    const box = padRef.current!.getBoundingClientRect();
    return [
      round(((e.clientX - box.left) / box.width) * WIDTH),
      round(((e.clientY - box.top) / box.height) * HEIGHT),
    ];
  };

  const save = async () => {
    if (!points) return;
    setStatus({ kind: "saving" });
    try {
      const res = await fetch("/draw/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ points }),
      });
      if (!res.ok) throw new Error(`The server said ${res.status}`);
      setStatus({ kind: "saved" });
    } catch (err) {
      setStatus({
        kind: "error",
        message: err instanceof Error ? err.message : "Saving failed",
      });
    }
  };

  const button =
    "rounded-lg border border-rule px-4 py-2 text-sm transition-colors hover:border-ink disabled:opacity-40";

  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto max-w-6xl px-6 pb-24 pt-28 outline-none"
    >
      <h1 className="text-4xl text-ink">Draw the hero</h1>
      <p className="mt-3 max-w-2xl text-graphite">
        Draw with your mouse, pen or finger. One continuous line works best;
        separate strokes are joined in the order you drew them. To trace your
        signature or a drawing, add a photo underneath first. This page only
        exists on your computer, not on the live site.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="pad-title">
          <h2 id="pad-title" className="mb-3 text-sm text-graphite">
            Your drawing
          </h2>
          <div className="relative overflow-hidden rounded-xl border border-rule bg-paper">
            {photo && (
              // eslint-disable-next-line @next/next/no-img-element -- local preview of a file the user picked
              <img
                src={photo}
                alt=""
                className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                style={{ opacity: photoOpacity }}
              />
            )}
            <svg
              ref={padRef}
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              className="relative block w-full touch-none cursor-crosshair"
              role="img"
              aria-label="Drawing pad"
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setStatus({ kind: "idle" });
                setActive([toPad(e)]);
              }}
              onPointerMove={(e) => {
                if (!active) return;
                setActive([...active, toPad(e)]);
              }}
              onPointerUp={() => {
                if (active && active.length > 1)
                  setStrokes([...strokes, active]);
                setActive(null);
              }}
              onPointerCancel={() => setActive(null)}
            >
              {[...strokes, ...(active ? [active] : [])].map((stroke, i) => (
                <path
                  key={i}
                  d={toPath(stroke)}
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth={4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </svg>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              className={button}
              disabled={!strokes.length}
              onClick={() => setStrokes(strokes.slice(0, -1))}
            >
              Undo stroke
            </button>
            <button
              type="button"
              className={button}
              disabled={!strokes.length}
              onClick={() => setStrokes([])}
            >
              Clear
            </button>
            <label className={`${button} cursor-pointer`}>
              {photo ? "Change photo" : "Add photo to trace"}
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setPhoto(URL.createObjectURL(file));
                }}
              />
            </label>
            {photo && (
              <label className="flex items-center gap-2 text-sm text-graphite">
                Photo
                <input
                  type="range"
                  min={0.1}
                  max={0.8}
                  step={0.05}
                  value={photoOpacity}
                  onChange={(e) => setPhotoOpacity(Number(e.target.value))}
                  className="w-24 accent-[var(--pen)]"
                />
              </label>
            )}
          </div>
        </section>

        <section aria-labelledby="preview-title">
          <h2 id="preview-title" className="mb-3 text-sm text-graphite">
            Redrawn by {cycles ? Math.min(circles, cycles.length) : 0} circles
          </h2>
          <div className="rounded-xl border border-rule bg-paper">
            <svg
              viewBox={`${-VIEW} ${-VIEW} ${2 * VIEW} ${2 * VIEW}`}
              className="block aspect-[4/3] w-full"
              role="img"
              aria-label="Preview of the drawing rebuilt from circles"
            >
              {preview && (
                <path
                  d={toPath(preview)}
                  fill="none"
                  stroke="var(--pen)"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </svg>
          </div>

          <label className="mt-4 flex items-center gap-3 text-sm text-graphite">
            Circles
            <input
              type="range"
              min={3}
              max={SAVED_POINTS}
              value={circles}
              onChange={(e) => setCircles(Number(e.target.value))}
              className="w-48 accent-[var(--pen)]"
            />
            <span className="tabular-nums">{circles}</span>
          </label>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              disabled={!points || status.kind === "saving"}
              onClick={save}
              className="rounded-lg bg-ink px-5 py-2.5 font-medium text-paper transition-transform hover:-translate-y-px disabled:opacity-40"
            >
              Use this drawing
            </button>
            <p className="text-sm text-graphite" role="status">
              {status.kind === "saving" && "Saving…"}
              {status.kind === "saved" && (
                <>
                  Saved to <code>src/data/drawing.ts</code>.{" "}
                  <Link href="/" className="text-pen underline">
                    See it on the home page
                  </Link>
                </>
              )}
              {status.kind === "error" && status.message}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
