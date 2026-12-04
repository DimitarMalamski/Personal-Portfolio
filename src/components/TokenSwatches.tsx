"use client";

import { useEffect, useRef, useState } from "react";

/*
 * The colour tokens for /system. Values are read live from the CSS, never
 * copied, so this page always shows what the site really uses. Text colours
 * also get their contrast against --paper, computed in the browser, and are
 * flagged when they fall below WCAG AA (4.5:1).
 */

type Token = { name: string; role: string; text?: boolean };

const TOKENS: Token[] = [
  { name: "--paper", role: "Page background" },
  { name: "--ink", role: "Body text", text: true },
  { name: "--graphite", role: "Secondary text, axes", text: true },
  { name: "--pen", role: "The drawing, links, data that matters", text: true },
  { name: "--margin", role: "Margin line, focus rings, red-pen marks", text: true },
  { name: "--rule", role: "Hairlines and borders" },
  { name: "--grid", role: "Squared paper (hero and graph only)" },
  { name: "--chart-1", role: "Chart reference series (dashed)" },
  { name: "--chart-2", role: "Chart main series (solid)" },
  { name: "--marker", role: "Highlighter strokes" },
];

type Rgba = [number, number, number, number];

function parse(color: string): Rgba | null {
  const m = color.match(/[\d.]+/g);
  if (!m || m.length < 3) return null;
  const [r, g, b, a = "1"] = m;
  return [Number(r), Number(g), Number(b), Number(a)];
}

function luminance([r, g, b]: Rgba) {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrast(a: Rgba, b: Rgba) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function label([r, g, b, a]: Rgba) {
  const hex = [r, g, b]
    .map((c) => Math.round(c).toString(16).padStart(2, "0"))
    .join("");
  return a < 1 ? `#${hex} at ${Math.round(a * 100)}%` : `#${hex}`;
}

export default function TokenSwatches() {
  const probes = useRef<Record<string, HTMLSpanElement | null>>({});
  const [values, setValues] = useState<Record<string, Rgba | null>>({});

  useEffect(() => {
    const read = () => {
      const next: Record<string, Rgba | null> = {};
      for (const t of TOKENS) {
        const el = probes.current[t.name];
        next[t.name] = el ? parse(getComputedStyle(el).color) : null;
      }
      setValues(next);
    };
    read();
    // Re-read when the theme toggle or the system theme changes.
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    const media = matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", read);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", read);
    };
  }, []);

  const paper = values["--paper"];

  return (
    <table className="tabular w-full border-collapse text-left text-[0.9375rem]">
      <caption className="sr-only">
        Colour tokens with their current value and contrast on paper
      </caption>
      <thead>
        <tr className="border-b border-rule text-graphite">
          <th scope="col" className="py-2 pr-3 font-normal smallcaps">
            Token
          </th>
          <th scope="col" className="py-2 pr-3 font-normal smallcaps">
            Role
          </th>
          <th scope="col" className="py-2 pr-3 font-normal smallcaps">
            Now
          </th>
          <th scope="col" className="py-2 font-normal smallcaps">
            Contrast
          </th>
        </tr>
      </thead>
      <tbody>
        {TOKENS.map((t) => {
          const v = values[t.name];
          const ratio = t.text && v && paper ? contrast(v, paper) : null;
          return (
            <tr key={t.name} className="border-b border-rule align-top">
              <td className="py-2 pr-3">
                <span className="flex items-center gap-2">
                  <span
                    ref={(el) => {
                      probes.current[t.name] = el;
                    }}
                    aria-hidden
                    className="inline-block h-5 w-5 shrink-0 border border-rule"
                    style={{
                      background: `var(${t.name})`,
                      color: `var(${t.name})`,
                    }}
                  />
                  {t.name}
                </span>
              </td>
              <td className="py-2 pr-3">{t.role}</td>
              <td className="py-2 pr-3 text-graphite">
                {v ? label(v) : "…"}
              </td>
              <td className="py-2">
                {ratio === null ? (
                  <span className="text-graphite">–</span>
                ) : (
                  <span className={ratio < 4.5 ? "text-margin" : undefined}>
                    {ratio.toFixed(1)}
                    {ratio < 4.5 ? " (below AA)" : ""}
                  </span>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
