"use client";

import { useEffect } from "react";

/*
 * Makes the notebook's ink appear as you read: highlighter marks swipe on
 * and margin-note arrows draw themselves when they scroll into view.
 *
 * Every [data-ink] element is fully visible by default. On load, only the
 * ones still below the screen (or right of it, like a plate further along
 * the §2 strip) are set to "waiting" and then animated once they appear; anything already in view, and everything under reduced
 * motion or without JavaScript, simply shows.
 */
export default function InkReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("ink-wait");
          observer.unobserve(entry.target);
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
    };
  }, []);

  return null;
}
