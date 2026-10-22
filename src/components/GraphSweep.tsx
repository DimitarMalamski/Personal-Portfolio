"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(DrawSVGPlugin, ScrollTrigger);

/*
 * Draws the timeline graph as you scroll: a "t" line sweeps left to right
 * and every axis, milestone and project interval appears when t reaches it,
 * so scrolling plays time forward. Scrolling back rewinds it.
 *
 * Only runs on wide screens without a reduced-motion preference. Everywhere
 * else (and without JavaScript) the graph is simply shown complete.
 */
export default function GraphSweep({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
      () => {
        const q = gsap.utils.selector(root);
        const at = (el: Element, key: string) =>
          Number((el as HTMLElement | SVGElement).dataset[key]);

        // The timeline runs from t = 0 to t = 1, scrubbed by scroll position.
        // Jumping to §2 from the menu leaves the graph's top about 340px below
        // the top of the screen on any screen height, so ending a little lower
        // than that shows the graph complete after a menu jump.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top 90%",
            end: "top 380px",
            scrub: 0.5,
          },
        });

        const playhead = q("[data-draw=playhead]")[0];
        tl.fromTo(
          playhead,
          { x: 0, opacity: 1 },
          { x: at(playhead, "span"), duration: 1 },
          0,
        );
        tl.to(playhead, { opacity: 0, duration: 0.04 }, 0.96);

        tl.from(q("[data-draw=y-axis]"), { drawSVG: 0, duration: 0.05 }, 0);
        tl.from(q("[data-draw=x-axis]"), { drawSVG: 0, duration: 0.94 }, 0);
        tl.from(q("[data-draw=future]"), { opacity: 0, duration: 0.05 }, 0.94);

        for (const el of q("[data-draw=reveal]")) {
          tl.from(el, { opacity: 0, duration: 0.03 }, at(el, "t"));
        }

        // Each project draws its interval while t passes from start to end.
        for (const project of q("[data-project]")) {
          const t0 = at(project, "t0");
          const t1 = at(project, "t1");
          tl.from(
            project.querySelectorAll("[data-draw=stroke]"),
            { drawSVG: 0, duration: Math.max(t1 - t0, 0.02) },
            t0,
          );
          tl.from(
            project.querySelectorAll("[data-draw=fade]"),
            { opacity: 0, duration: 0.04 },
            t0,
          );
        }
      },
    );

    return () => mm.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
