"use client";

import { useEffect } from "react";

/*
 * Makes BigName fill its column exactly in the font that is showing: the
 * stylesheet's `--name-k` is right for STIX Two Text, so this only changes
 * it while the fallback font shows, or if the font renders a little wider
 * or narrower than measured. The size is in container units, so one
 * correction holds at every width.
 */
export default function NameFit() {
  useEffect(() => {
    const fit = () => {
      document.querySelectorAll<HTMLElement>(".big-name").forEach((name) => {
        const letters = name.querySelector<HTMLElement>(".big-name-letters");
        const width = name.clientWidth;
        if (!letters || !width) return;
        const k0 = parseFloat(
          getComputedStyle(name).getPropertyValue("--name-k"),
        );
        if (!k0) return;
        const set = (k: number) =>
          name.style.setProperty("--name-k", k.toFixed(4));
        const fits = (k: number) => {
          set(k);
          return letters.getBoundingClientRect().width <= width;
        };
        // One step is enough where text widths scale smoothly. Where glyph
        // widths are rounded to whole pixels (Chrome on Linux) they jump, so
        // search for the largest size (smallest k) that still fits.
        const guess = (k0 * letters.getBoundingClientRect().width) / width;
        let big = guess * 0.97; // likely too wide
        let small = guess * 1.03; // likely fits
        if (fits(big)) return;
        if (!fits(small)) small *= 1.1;
        for (let i = 0; i < 14; i++) {
          const mid = (big + small) / 2;
          if (fits(mid)) small = mid;
          else big = mid;
        }
        set(small);
      });
    };
    fit();
    document.fonts.ready.then(fit);
    document.fonts.addEventListener("loadingdone", fit);
    return () => document.fonts.removeEventListener("loadingdone", fit);
  }, []);

  return null;
}
