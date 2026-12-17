"use client";

import { useEffect } from "react";

/*
 * Makes BigName fill its column exactly in the font that is showing: the
 * stylesheet's `--name-k` is right for STIX Two Text, so this only changes
 * it while the fallback font shows, or if the font renders a little wider
 * or narrower than measured. The size is in container units, so one
 * correction holds at every width.
 *
 * The search runs on a hidden copy of the name inside a box with
 * `contain: strict`, so each try lays out only that copy. Trying sizes on
 * the real name made the browser lay out the whole page up to 16 times,
 * which was most of the home page's blocking time (Lighthouse).
 */

/** How close to the column width counts as a fit, to skip the search. */
const CLOSE_ENOUGH = 0.995;

function fitName(name: HTMLElement) {
  const letters = name.querySelector<HTMLElement>(".big-name-letters");
  const width = name.clientWidth;
  if (!letters || !width) return;

  // Usually the stylesheet is already right: one read, nothing written.
  const now = letters.getBoundingClientRect().width;
  if (now <= width && now >= width * CLOSE_ENOUGH) return;

  const style = getComputedStyle(name);
  const box = document.createElement("div");
  box.setAttribute("aria-hidden", "true");
  box.style.cssText =
    "position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden;" +
    "visibility:hidden;pointer-events:none;contain:strict";
  const copy = document.createElement("span");
  copy.className = "big-name-letters";
  copy.innerHTML = letters.innerHTML;
  copy.style.cssText = `white-space:nowrap;letter-spacing:-0.02em;font-family:${style.fontFamily};font-weight:${style.fontWeight}`;
  copy
    .querySelectorAll<HTMLElement>("*")
    .forEach((el) => (el.style.animation = "none"));
  box.append(copy);
  name.append(box);

  const fits = (size: number) => {
    copy.style.fontSize = `${size}px`;
    return copy.getBoundingClientRect().width <= width;
  };
  // One step is enough where text widths scale smoothly. Where glyph widths
  // are rounded to whole pixels (Chrome on Linux) they jump, so search for
  // the largest size that still fits.
  const current = parseFloat(style.fontSize);
  const guess = (current * width) / now;
  let small = guess * 0.97; // likely fits
  let big = guess * 1.03; // likely too wide
  if (!fits(small)) small *= 0.9;
  for (let i = 0; i < 14; i++) {
    const mid = (small + big) / 2;
    if (fits(mid)) small = mid;
    else big = mid;
  }
  box.remove();
  // The size is 100cqw / k, and the column is the container.
  name.style.setProperty("--name-k", (width / small).toFixed(4));
}

export default function NameFit() {
  useEffect(() => {
    const fit = () =>
      document.querySelectorAll<HTMLElement>(".big-name").forEach(fitName);
    fit();
    document.fonts.ready.then(fit);
    document.fonts.addEventListener("loadingdone", fit);
    return () => document.fonts.removeEventListener("loadingdone", fit);
  }, []);

  return null;
}
