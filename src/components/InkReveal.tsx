"use client";

import { useEffect } from "react";

/*
 * Makes the notebook's ink appear as you read: highlighter marks swipe on
 * and margin-note arrows draw themselves when they scroll into view.
 *
 * Every [data-ink] element is fully visible by default. On load, only the
 * ones still below the screen (or right of it, like a plate further along
 * the §2 strip) are set to "waiting" and then animated once they appear;
 * anything already in view, and everything under reduced
 * motion or without JavaScript, simply shows.
 */
export default function InkReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // The marks waiting to be drawn, so a cleanup can hand them back.
    const waiting = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("ink-wait");
          observer.unobserve(entry.target);
          waiting.delete(entry.target);
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );

    const watch = () => {
      document
        .querySelectorAll("[data-ink]:not([data-ink-seen])")
        .forEach((el) => {
          el.setAttribute("data-ink-seen", "");
          const box = el.getBoundingClientRect();
          if (box.top > window.innerHeight || box.left > window.innerWidth) {
            el.classList.add("ink-wait");
            observer.observe(el);
            waiting.add(el);
          }
        });
    };
    watch();

    // Pick up marks on pages reached by client-side navigation.
    const mutations = new MutationObserver(watch);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      // Unmark what never got drawn, so the next run (React runs effects
      // twice in development) watches it again instead of leaving it hidden.
      for (const el of waiting) {
        el.classList.remove("ink-wait");
        el.removeAttribute("data-ink-seen");
      }
    };
  }, []);

  return null;
}
