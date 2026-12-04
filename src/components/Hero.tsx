"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import FrontMatter from "@/components/FrontMatter";
import { frontMatter, profile, references } from "@/data/profile";
import {
  heroCycles as cycles,
  heroPathD,
  POINTS,
  sampleHeroPath as samplePath,
} from "@/lib/heroPath";

/** One full turn of the circles, in milliseconds. */
const DURATION = 4500;
/** Resolution of the line drawn during the animation. */
const SAMPLES = 900;
/** The drawing fits in [-1, 1]; this leaves a small margin around it. */
const VIEW = 1.12;

type Mode = "play" | "replay";

// Contact, as in §4: the email address, LinkedIn and GitHub.
const contact = ["Email", "LinkedIn", "GitHub"].flatMap((label) =>
  references
    .filter((r) => r.label === label)
    .map((r) => ({ text: label === "Email" ? r.text : label, href: r.href })),
);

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
  const [count, setCount] = useState(POINTS);
  const [run, setRun] = useState(0);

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

  const finalPath = useMemo(() => heroPathD(count), [count]);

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
      if (visible && !wasVisible && !finished) {
        last = 0;
        frame = requestAnimationFrame(tick);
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
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pb-12 pt-20 lg:items-start lg:pl-[11.5625rem] lg:pr-8"
    >
      <div
        aria-hidden
        className="graph-paper pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />

      <div className="relative w-full max-w-2xl lg:max-w-[56rem]">
        <div className="relative h-[clamp(96px,calc(70svh-352px),340px)] w-full md:h-[clamp(160px,33vh,340px)] lg:aspect-square lg:w-auto">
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

        <div className="mt-4 text-center md:mt-6 lg:text-left">
          <h1 className="text-5xl font-medium tracking-tight text-ink sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-xl italic text-ink/80 sm:text-2xl">
            {profile.tagline}
          </p>

          <div className="hero-actions mt-5 flex justify-center gap-3 md:mt-6 lg:justify-start">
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

          <FrontMatter
            className="mx-auto mt-5 max-w-2xl md:mt-8 lg:mx-0 xl:max-w-4xl"
            fields={[
              ...frontMatter,
              { label: "Contact", links: contact },
            ]}
          />

          <details className="group mx-auto mt-6 max-w-md text-sm text-graphite lg:mx-0">
            <summary className="cursor-pointer list-none transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
              <span className="italic">How is this drawn?</span>
            </summary>
            <div className="mt-3 space-y-3">
              <p>
                The line above is traced by {count} spinning circles stacked
                end to end, a Fourier series. Fewer circles give a rougher
                drawing.
              </p>
              <label className="flex items-center justify-center gap-3 lg:justify-start">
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
                  }}
                  className="w-40 accent-[var(--pen)]"
                />
                <span className="tabular w-8">{count}</span>
              </label>
              <button
                type="button"
                onClick={replay}
                className="rounded-full border border-rule px-3 py-1 transition-colors hover:text-ink"
              >
                Replay
              </button>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
