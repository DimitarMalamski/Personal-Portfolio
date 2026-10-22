"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { heroDrawing } from "@/data/drawing";
import {
  catmullRom,
  dft,
  normalise,
  resample,
  tipAt,
  type Epicycle,
} from "@/lib/fourier";
import { FourierVoice } from "@/lib/fourierVoice";

/** One full turn of the circles, in milliseconds. */
const DURATION = 4500;
/** How many points the drawing is resampled to (= max number of circles). */
const POINTS = 320;
/** Resolution of the finished line. */
const SAMPLES = 900;
/** The drawing fits in [-1, 1]; this leaves a small margin around it. */
const VIEW = 1.12;

const cycles: Epicycle[] = dft(
  resample(
    normalise(
      heroDrawing.smooth
        ? catmullRom(heroDrawing.points, 16)
        : heroDrawing.points,
    ),
    POINTS,
  ),
);

function samplePath(count: number) {
  return Array.from({ length: SAMPLES + 1 }, (_, i) =>
    tipAt(cycles, (i / SAMPLES) * 2 * Math.PI, count),
  );
}

type Mode = "play" | "replay";

// Read once, before React touches the page: the boot script in layout.tsx
// sets data-intro="play" on wide screens without reduced motion.
const bootIntro =
  typeof document === "undefined"
    ? undefined
    : document.documentElement.dataset.intro;

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const finishRef = useRef<() => void>(() => {});
  const countRef = useRef(POINTS);
  const voiceRef = useRef<FourierVoice | null>(null);
  const soundRef = useRef(false);
  const [count, setCount] = useState(POINTS);
  const [run, setRun] = useState(0);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => () => voiceRef.current?.dispose(), []);

  // The animation pauses while the drawing is off screen, so bring it into
  // view (scrolling as little as possible) before playing it again.
  const replay = () => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    canvasRef.current?.parentElement?.scrollIntoView({
      block: "nearest",
      behavior: reduced ? "auto" : "smooth",
    });
    setRun((r) => r + 1);
  };

  // Sound is off by default and only ever starts from this button.
  const toggleSound = () => {
    const on = !soundRef.current;
    soundRef.current = on;
    setSoundOn(on);
    if (!on) {
      voiceRef.current?.stop();
      return;
    }
    voiceRef.current ??= new FourierVoice();
    voiceRef.current.setCircles(cycles, countRef.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      voiceRef.current.preview(2500);
    } else {
      replay(); // play the drawing again, now with sound
    }
  };

  const finalPath = useMemo(
    () =>
      samplePath(count)
        .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(4)} ${y.toFixed(4)}`)
        .join(""),
    [count],
  );

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // First load: the boot script decides whether to play.
    // Later runs come from the Replay button.
    let mode: Mode | null = null;
    if (run === 0) mode = bootIntro === "play" ? "play" : null;
    else if (!reduced) mode = "replay";
    if (!mode) return;
    root.dataset.intro = mode;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      delete root.dataset.intro;
      return;
    }

    const count = countRef.current;
    const path = samplePath(count);
    // The circles' tones play only while they spin and are on screen.
    const sound = (on: boolean) => {
      const voice = voiceRef.current;
      if (!voice) return;
      if (on && soundRef.current) voice.start();
      else voice.stop();
    };
    voiceRef.current?.setCircles(cycles, count);
    sound(true);
    let t = 0;
    let last = 0;
    let frame = 0;
    let visible = true;
    let finished = false;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const scale = Math.min(w, h) / (2 * VIEW);
      const cx = w / 2;
      const cy = h / 2;
      const css = getComputedStyle(root);
      const pen = css.getPropertyValue("--pen");
      const rule = css.getPropertyValue("--rule");
      const graphite = css.getPropertyValue("--graphite");

      ctx.clearRect(0, 0, w, h);

      // The spinning circles and their arms.
      let x = 0;
      let y = 0;
      for (let i = 0; i < count; i++) {
        const c = cycles[i];
        const px = x;
        const py = y;
        const angle = c.freq * t + c.phase;
        x += c.amp * Math.cos(angle);
        y += c.amp * Math.sin(angle);
        if (c.amp * scale < 0.6) continue;
        ctx.strokeStyle = rule;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.arc(cx + px * scale, cy + py * scale, c.amp * scale, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.strokeStyle = graphite;
        ctx.beginPath();
        ctx.moveTo(cx + px * scale, cy + py * scale);
        ctx.lineTo(cx + x * scale, cy + y * scale);
        ctx.stroke();
      }

      // The line drawn so far.
      const upTo = Math.floor((t / (2 * Math.PI)) * SAMPLES);
      ctx.strokeStyle = pen;
      ctx.lineWidth = 2.2;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let i = 0; i <= upTo; i++) {
        const [px, py] = path[i];
        if (i) ctx.lineTo(cx + px * scale, cy + py * scale);
        else ctx.moveTo(cx + px * scale, cy + py * scale);
      }
      ctx.lineTo(cx + x * scale, cy + y * scale);
      ctx.stroke();
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(frame);
      sound(false);
      delete root.dataset.intro;
    };
    finishRef.current = finish;

    const tick = (now: number) => {
      if (!visible) return;
      // Cap each step so a slow frame or a background tab doesn't skip ahead.
      if (last) t += (Math.min(now - last, 50) / DURATION) * 2 * Math.PI;
      last = now;
      if (t >= 2 * Math.PI) {
        finish();
        return;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    // Pause while the hero is scrolled out of view.
    const observer = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      visible = entry.isIntersecting;
      if (finished) return;
      if (!visible) sound(false);
      if (visible && !wasVisible) {
        last = 0;
        frame = requestAnimationFrame(tick);
        sound(true);
      }
    });
    observer.observe(canvas);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      finish();
    };
  }, [run]);

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-24"
    >
      <div
        aria-hidden
        className="graph-paper pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />

      <div className="relative w-full max-w-2xl">
        <div className="relative h-[clamp(200px,38vh,360px)] w-full">
          <svg
            className="hero-final absolute inset-0 h-full w-full transition-opacity duration-500"
            viewBox={`${-VIEW} ${-VIEW} ${2 * VIEW} ${2 * VIEW}`}
            role="img"
            aria-label="A line drawing traced by spinning circles"
          >
            <path
              d={finalPath}
              fill="none"
              stroke="var(--pen)"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <canvas
            ref={canvasRef}
            aria-hidden
            className="hero-canvas absolute inset-0 h-full w-full"
          />
          <button
            type="button"
            onClick={() => finishRef.current()}
            className="hero-skip absolute bottom-0 right-0 rounded-full border border-rule bg-paper/80 px-3 py-1 text-xs text-graphite transition-colors hover:text-ink"
          >
            Skip animation
          </button>
        </div>

        <div className="hero-text mt-8 text-center">
          <h1 className="text-5xl font-medium tracking-tight text-ink sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-xl italic text-ink/80 sm:text-2xl">
            {profile.tagline}
          </p>
          <p className="mt-3 text-sm text-graphite">{profile.role}</p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-sm bg-ink px-6 py-2.5 text-paper transition-opacity hover:opacity-85"
            >
              View projects
            </a>
            <a
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-sm border border-ink/40 px-6 py-2.5 text-ink transition-colors hover:border-ink"
            >
              CV
            </a>
          </div>

          <details className="group mx-auto mt-10 max-w-md text-sm text-graphite">
            <summary className="cursor-pointer list-none transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
              <span className="italic">How is this drawn?</span>
            </summary>
            <div className="mt-3 space-y-3">
              <p>
                The line above is traced by {count} spinning circles stacked
                end to end, a Fourier series. Fewer circles give a rougher
                drawing.
              </p>
              <label className="flex items-center justify-center gap-3">
                <span>Circles</span>
                <input
                  type="range"
                  aria-label="Number of circles"
                  min={3}
                  max={POINTS}
                  value={count}
                  onChange={(e) => {
                    countRef.current = Number(e.target.value);
                    setCount(countRef.current);
                    // With sound on, hear the new number of circles.
                    const voice = voiceRef.current;
                    const drawing = !!document.documentElement.dataset.intro;
                    if (voice && soundRef.current && !drawing) {
                      voice.setCircles(cycles, countRef.current);
                      voice.preview();
                    }
                  }}
                  className="w-40 accent-[var(--pen)]"
                />
                <span className="tabular w-8">{count}</span>
              </label>
              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  onClick={replay}
                  className="rounded-full border border-rule px-3 py-1 transition-colors hover:text-ink"
                >
                  Replay
                </button>
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label="Sound"
                  aria-pressed={soundOn}
                  className={`rounded-full border px-3 py-1 transition-colors hover:text-ink ${
                    soundOn ? "border-pen text-pen" : "border-rule"
                  }`}
                >
                  Sound {soundOn ? "on" : "off"}
                </button>
              </div>
              {soundOn && (
                <p>
                  Each circle is now a tone: its speed sets the pitch and its
                  size the volume. Circles turning one way play on the right,
                  the other way on the left.
                </p>
              )}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
