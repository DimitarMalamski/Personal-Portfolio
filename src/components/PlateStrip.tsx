"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { rosePath } from "@/components/RoseCurve";
import ScrollFrame from "@/components/ScrollFrame";
import type { NumberedProject } from "@/data/projects";

/*
 * §2's Figure 1: one large plate per project, newest first, in a row that
 * runs from window edge to window edge and scrolls sideways (see
 * ScrollFrame for focus, fades and buttons). Each plate shows the
 * project's own rose, which draws itself the first time the plate is seen
 * (InkReveal), and links to its statement below.
 *
 * Above the row, a ruler maps the whole row: a tick per year where its
 * projects begin, and a red window over the part in view. A mouse can drag
 * the row. Without JavaScript it is a plain row of links that scrolls
 * sideways.
 *
 * With a fine pointer from `md` up the block is pinned: it sticks below
 * the navbar inside a wrapper as tall as the block plus the row's
 * overflow, and the page's own scroll moves the row sideways, one pixel
 * for one pixel, so a fast scroll goes through the plates, not past them.
 * Moving the row itself (drag, arrow keys, Tab, a sideways swipe) scrolls
 * the page to match, and the buttons scroll the page. Otherwise (touch,
 * narrow) the wheel scrolls the row while it can still move.
 *
 * A plate with a screenshot shows it in pen ink on hover or focus, in
 * place of the rose; on touch screens as a small inset in the top right
 * corner (see .plate-shot in globals.css).
 */

const noop = () => () => {};

/** When the strip is pinned (see above). */
const PIN = "(pointer: fine) and (min-width: 768px)";

/** A project with its origin as plain text ("From Axiom A.3 (Fontys ICT)"). */
export type PlateProject = NumberedProject & { origin: string };

/** Where plate i starts on the ruler, in percent. */
const at = (i: number, n: number) => `${(i / n) * 100}%`;

function Ruler({ projects }: { projects: PlateProject[] }) {
  const n = projects.length;
  // A long tick and the year at the first plate of each start year.
  const years = projects.flatMap((p, i) => {
    const year = Math.floor(p.start);
    return i === 0 || Math.floor(projects[i - 1].start) !== year
      ? [{ i, year }]
      : [];
  });
  const ticks = Array.from({ length: n * 4 + 1 }, (_, k) => k / 4);

  return (
    <div aria-hidden className="plate-ruler relative mb-3 h-9 border-b border-graphite">
      {ticks.map((t) => (
        <span
          key={t}
          className="absolute bottom-0 h-1.5 w-px bg-graphite"
          style={{ left: at(t, n) }}
        />
      ))}
      {years.map(({ i, year }) => (
        <span key={year}>
          <span
            className="absolute bottom-0 h-3 w-px bg-ink"
            style={{ left: at(i, n) }}
          />
          <span
            className="tabular absolute bottom-3.5 ml-1 text-[0.8125rem] leading-none text-graphite"
            style={{ left: at(i, n) }}
          >
            {year}
          </span>
        </span>
      ))}
      <span
        data-window
        className="plate-window absolute -bottom-px left-0 h-3 border-[1.5px] border-b-0 border-margin bg-margin/10"
      />
    </div>
  );
}

function Plate({ project: p }: { project: PlateProject }) {
  return (
    <li data-plate className="shrink-0 snap-start">
      <a
        href={`#theorem-${p.slug}`}
        aria-labelledby={`plate-${p.slug}-title plate-${p.slug}-number`}
        draggable={false}
        data-shot={p.shot ? "" : undefined}
        className="plate group block w-[80vw] max-w-[25rem] md:w-[25rem]"
      >
        <span className="mb-1.5 flex justify-between gap-4 text-[0.8125rem] text-graphite">
          <span id={`plate-${p.slug}-number`}>
            {p.kind} {p.number}
          </span>
          <span>{p.period}</span>
        </span>
        <span className="relative block h-[240px] border border-rule bg-paper transition-[transform,border-color] duration-200 ease-out group-hover:border-pen group-focus-visible:border-pen motion-safe:group-hover:-translate-y-1.5 motion-safe:group-focus-visible:-translate-y-1.5 md:h-[300px]">
          <svg
            viewBox="0 0 200 200"
            aria-hidden
            data-ink
            className="plate-rose ink-draw absolute inset-x-0 top-3 h-[52%] w-full md:h-[62%]"
          >
            <path
              d={rosePath(p.slug, 100, 100, 92)}
              pathLength={1}
              fill="none"
              stroke="var(--pen)"
              strokeWidth={1.4}
              strokeLinejoin="round"
            />
          </svg>
          {p.shot && (
            <span className={p.shotDark ? "plate-shot plate-shot-dark" : "plate-shot"}>
              <Image
                src={p.shot}
                alt={`Screenshot of ${p.title}`}
                fill
                sizes="(hover: none) 128px, 400px"
                draggable={false}
              />
              <span className="plate-shot-veil" />
            </span>
          )}
          <span className="absolute inset-x-5 bottom-4 block">
            <span
              id={`plate-${p.slug}-title`}
              className="block text-[1.4375rem] leading-tight text-ink"
            >
              {p.title}
            </span>
            <span className="mt-0.5 block text-[0.9375rem] italic leading-snug text-graphite">
              {p.theorem}
            </span>
            {p.origin && (
              <span className="mt-1 block text-[0.8125rem] text-graphite">
                {p.origin}
              </span>
            )}
          </span>
        </span>
      </a>
    </li>
  );
}

export default function PlateStrip({
  projects,
  number = "1",
}: {
  /** Newest first. */
  projects: PlateProject[];
  /** The figure's number in its caption. */
  number?: string;
}) {
  const pin = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  // Set while pinned: moves the row by scrolling the page.
  const steer = useRef<((left: number, b: ScrollBehavior) => boolean) | null>(
    null,
  );
  // False on the server and during hydration, true afterwards.
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const n = projects.length;

  useEffect(() => {
    const wrap = pin.current;
    const root = box.current;
    const el = root?.querySelector<HTMLElement>('[role="region"]');
    const win = root?.querySelector<HTMLElement>("[data-window]");
    if (!wrap || !root || !el || !win) return;
    const plates = [...el.querySelectorAll<HTMLElement>("[data-plate]")];
    if (!plates.length) return;

    // Move the ruler's window and the counter with the row.
    const update = () => {
      const first = plates[0];
      const last = plates[plates.length - 1];
      const start = first.offsetLeft;
      const span = last.offsetLeft + last.offsetWidth - start;
      const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
      const left = el.scrollLeft + pad;
      const right = el.scrollLeft + el.clientWidth;
      const from = Math.min(Math.max(left - start, 0), span) / span;
      const to = Math.min(Math.max(right - start, 0), span) / span;
      win.style.left = `${from * 100}%`;
      win.style.width = `${Math.max(to - from, 0) * 100}%`;
      const i = plates.findIndex((p) => p.offsetLeft + p.offsetWidth / 2 >= left);
      if (count.current) count.current.textContent = String((i < 0 ? n - 1 : i) + 1);
    };

    // Pinned: the page's scroll drives the row (see the comment above).
    const media = window.matchMedia(PIN);
    let pinned = false;
    let last = -1; // the row's position as last set from the page
    const travel = () => el.scrollWidth - el.clientWidth;
    // The page's scroll position at which the row is at `left`.
    const pageAt = (left: number) =>
      window.scrollY +
      wrap.getBoundingClientRect().top -
      (parseFloat(getComputedStyle(root).top) || 0) +
      left;
    const follow = () => {
      if (!pinned) return;
      const x = Math.min(Math.max(window.scrollY - pageAt(0), 0), travel());
      if (Math.abs(el.scrollLeft - x) >= 0.5) el.scrollLeft = x;
      last = el.scrollLeft;
    };
    const fit = () => {
      if (!pinned) return;
      wrap.style.setProperty("--pin-h", `${root.offsetHeight + travel()}px`);
      wrap.style.setProperty("--pin-block", `${root.offsetHeight}px`);
      follow();
    };
    // The row moved by itself (drag, keys, focus): the page follows.
    const lead = () => {
      if (!pinned || Math.abs(el.scrollLeft - last) < 1) return;
      last = el.scrollLeft;
      window.scrollTo({ top: pageAt(last), behavior: "instant" });
    };
    const setPinned = () => {
      pinned = media.matches;
      wrap.toggleAttribute("data-pinned", pinned);
      if (pinned) {
        el.dataset.free = "";
        fit();
      } else {
        delete el.dataset.free;
        wrap.style.removeProperty("--pin-h");
        wrap.style.removeProperty("--pin-block");
      }
    };
    steer.current = (left, behavior) => {
      if (!pinned) return false;
      window.scrollTo({ top: pageAt(left), behavior });
      return true;
    };

    // Scroll snap would pull every small wheel or drag step back to the
    // plate it started from, so it is off while the row is being moved
    // (and always while pinned).
    let rest = 0;
    const free = (ms?: number) => {
      el.dataset.free = "";
      clearTimeout(rest);
      if (ms)
        rest = window.setTimeout(() => {
          if (!pinned) delete el.dataset.free;
        }, ms);
    };

    // Not pinned: the wheel scrolls the row sideways while it can still
    // move; at either end the page scrolls as usual.
    const onWheel = (e: WheelEvent) => {
      if (pinned || e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX))
        return;
      const dy = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
      const max = el.scrollWidth - el.clientWidth;
      if ((dy > 0 && el.scrollLeft < max - 1) || (dy < 0 && el.scrollLeft > 1)) {
        e.preventDefault();
        free(200);
        el.scrollLeft += dy;
      }
    };

    // Drag with a mouse (touch swipes natively). A drag is not a click.
    let drag: { x: number; left: number; moved: boolean } | null = null;
    const swallow = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { x: e.clientX, left: el.scrollLeft, moved: false };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved) {
        if (Math.abs(dx) < 5) return;
        drag.moved = true;
        el.dataset.dragging = "";
        free();
        window.getSelection()?.removeAllRanges();
      }
      el.scrollLeft = drag.left - dx;
    };
    const onUp = () => {
      if (!drag) return;
      const moved = drag.moved;
      drag = null;
      delete el.dataset.dragging;
      if (moved) {
        free(50);
        el.addEventListener("click", swallow, { capture: true, once: true });
        setTimeout(() => el.removeEventListener("click", swallow, true), 0);
      }
    };

    setPinned();
    update();
    media.addEventListener("change", setPinned);
    window.addEventListener("scroll", follow, { passive: true });
    el.addEventListener("scroll", update, { passive: true });
    el.addEventListener("scroll", lead, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    const resize = new ResizeObserver(() => {
      fit();
      update();
    });
    resize.observe(el);
    resize.observe(root);
    return () => {
      steer.current = null;
      media.removeEventListener("change", setPinned);
      window.removeEventListener("scroll", follow);
      el.removeEventListener("scroll", update);
      el.removeEventListener("scroll", lead);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      resize.disconnect();
      clearTimeout(rest);
    };
  }, [n]);

  return (
    <figure className="plate-strip">
      <div ref={pin} className="plate-pin">
        <div ref={box} className="bleed">
          <div className="bleed-pad">
            <p className="mb-2 flex justify-between gap-4 text-[0.9375rem] text-graphite">
              <span>Plates 1–{n}, newest first</span>
              <span className="tabular plate-count">
                <span ref={count}>1</span> / {n}
              </span>
            </p>
            <Ruler projects={projects} />
          </div>
          <ScrollFrame
            label="Projects, newest first"
            newestFirst
            frameClassName="plate-scroll overflow-x-auto pt-2 pb-6"
            onScrollTo={(left, b) => steer.current?.(left, b) ?? false}
          >
            <ol className="bleed-pad relative flex w-max gap-5">
              {projects.map((p) => (
                <Plate key={p.slug} project={p} />
              ))}
            </ol>
          </ScrollFrame>
        </div>
      </div>
      <figcaption className="mt-4 max-w-[38rem] text-[0.9375rem]">
        <span className="font-bold">Figure {number}.</span> The projects, newest
        first. Scroll sideways{ready && ", or use the buttons"}; select a plate
        to go to its statement below.
      </figcaption>
    </figure>
  );
}

