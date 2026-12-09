"use client";

import { useEffect, useRef } from "react";

/*
 * The scroll link of the path graph (spec 0008). From tablets up, with
 * motion, the figure is pinned (CSS: `.pg-pin[data-pinned]`) while the page
 * scrolls through a tall wrapper; this sets `--pg-p`, how far through it
 * the reader is (0 to 1), and the stylesheet draws the curve and shows the
 * events from it. Elsewhere it does nothing and the graph is complete.
 */
export default function PathGraphPin({
  pinned,
  className = "",
  children,
}: {
  pinned: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !pinned) return;
    const wide = window.matchMedia("(min-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let on = false;

    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      // The sticky part sits under the 4rem navbar.
      const top =
        parseFloat(getComputedStyle(el).getPropertyValue("--pg-top")) || 64;
      const run = box.height - (window.innerHeight - top);
      const p = run > 0 ? (top - box.top) / run : 1;
      el.style.setProperty("--pg-p", Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const start = () => {
      if (on) return;
      on = true;
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      update();
    };
    const stop = () => {
      if (!on) return;
      on = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      frame = 0;
      el.style.removeProperty("--pg-p");
    };
    const check = () => (wide.matches && !reduced.matches ? start() : stop());
    check();
    wide.addEventListener("change", check);
    reduced.addEventListener("change", check);
    return () => {
      stop();
      wide.removeEventListener("change", check);
      reduced.removeEventListener("change", check);
    };
  }, [pinned]);

  return (
    <div
      ref={ref}
      className={`pg-pin ${className}`}
      data-pinned={pinned || undefined}
      // On phones the graph draws once as it scrolls into view (InkReveal).
      data-ink=""
    >
      {children}
    </div>
  );
}
