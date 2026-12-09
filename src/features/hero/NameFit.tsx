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
        // A few passes: where glyph widths are rounded to whole pixels
        // (Chrome on Linux), one correction can land a pixel or two off.
        for (let pass = 0; pass < 4; pass++) {
          const k = parseFloat(
            getComputedStyle(name).getPropertyValue("--name-k"),
          );
          const ratio = letters.getBoundingClientRect().width / width;
          if (!k || (ratio <= 1 && ratio > 0.998)) break;
          // Never wider than the column: aim a hair inside it.
          name.style.setProperty("--name-k", (k * ratio * 1.001).toFixed(4));
        }
      });
    };
    fit();
    document.fonts.ready.then(fit);
    document.fonts.addEventListener("loadingdone", fit);
    return () => document.fonts.removeEventListener("loadingdone", fit);
  }, []);

  return null;
}
