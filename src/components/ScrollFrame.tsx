"use client";

import { useEffect, useId, useRef, useSyncExternalStore } from "react";

/*
 * A frame for a figure wider than the page (Figure 1). It is a named,
 * focusable region, so arrow keys scroll it. With JavaScript it opens at
 * the newest (right) end, fades the edges where more is hidden that way,
 * and shows four text buttons under it. Without JavaScript it starts at
 * the left, with a fade on the right, and the buttons stay hidden.
 */

const noop = () => () => {};

export default function ScrollFrame({
  label,
  className = "",
  children,
}: {
  /** The region's name, read out when it gets focus. */
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const id = useId();
  const outer = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  // False on the server and during hydration, true afterwards.
  const ready = useSyncExternalStore(noop, () => true, () => false);

  useEffect(() => {
    const el = frame.current;
    const box = outer.current;
    if (!el || !box) return;

    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const atStart = el.scrollLeft <= 1;
      const atEnd = el.scrollLeft >= max - 1;
      box.toggleAttribute("data-more-left", !atStart);
      box.toggleAttribute("data-more-right", !atEnd);
      // Keep the fades off the scrollbar.
      box.style.setProperty("--bar", `${el.offsetHeight - el.clientHeight}px`);
      box.querySelectorAll<HTMLButtonElement>("[data-to]").forEach((b) => {
        const back = b.dataset.to === "start" || b.dataset.to === "back";
        b.setAttribute("aria-disabled", String(back ? atStart : atEnd));
      });
    };

    // Open at the newest end.
    el.scrollLeft = el.scrollWidth;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, [ready]);

  const go = (to: "start" | "back" | "forward" | "end") => {
    const el = frame.current;
    if (!el) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const behavior: ScrollBehavior = reduced ? "auto" : "smooth";
    const step = el.clientWidth * 0.8;
    if (to === "start") el.scrollTo({ left: 0, behavior });
    else if (to === "end") el.scrollTo({ left: el.scrollWidth, behavior });
    else el.scrollBy({ left: to === "back" ? -step : step, behavior });
  };

  const button = (to: "start" | "back" | "forward" | "end", text: string) => (
    <button
      type="button"
      data-to={to}
      aria-controls={id}
      onClick={(e) => {
        if (e.currentTarget.getAttribute("aria-disabled") !== "true") go(to);
      }}
      className="scroll-control smallcaps"
    >
      {text}
    </button>
  );

  return (
    <div ref={outer} className={`scroll-frame ${className}`} data-more-right="">
      <div className="relative">
        <div
          ref={frame}
          id={id}
          role="region"
          aria-label={label}
          tabIndex={0}
          className="graph-scroll overflow-x-auto pb-2"
        >
          {children}
        </div>
        <span aria-hidden className="scroll-fade scroll-fade-left" />
        <span aria-hidden className="scroll-fade scroll-fade-right" />
      </div>
      {ready && (
        <div
          role="group"
          aria-label={`Scroll ${label.split(",")[0]}`}
          className="scroll-controls mt-2 flex justify-between text-[0.9375rem]"
        >
          <span className="flex gap-5">
            {button("start", "earliest")}
            {button("back", "earlier")}
          </span>
          <span className="flex gap-5">
            {button("forward", "later")}
            {button("end", "newest")}
          </span>
        </div>
      )}
    </div>
  );
}
