import { Fragment } from "react";

/*
 * Hand annotations on text, like marks in a notebook:
 *   ==text==   highlighter
 *   ((text))   circled in red pen
 *   ~~text~~   struck through (something replaced)
 *   __text__   underlined with a wavy pen line
 * Each one draws itself once as it scrolls into view (see InkReveal).
 */

const PATTERN = /(==.+?==|\(\(.+?\)\)|~~.+?~~|__.+?__)/;

/**
 * A red pen loop around the text. The ellipses are sized in percentages of
 * the box (no viewBox), so the stroke never stretches and the draw-on works;
 * a second, slightly offset stroke is the pen overshooting where it started.
 */
export function Circled({ children }: { children: React.ReactNode }) {
  return (
    <span data-ink className="ink-circle">
      {children}
      <svg aria-hidden>
        <ellipse cx="50%" cy="52%" rx="49%" ry="46%" pathLength={1} />
        <ellipse
          className="overshoot"
          cx="51%"
          cy="47%"
          rx="49.5%"
          ry="49%"
          pathLength={1}
        />
      </svg>
    </span>
  );
}

export default function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split(PATTERN).map((part, i) => {
        if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
        const inner = part.slice(2, -2);
        switch (part.slice(0, 2)) {
          case "((":
            return <Circled key={i}>{inner}</Circled>;
          case "~~":
            return (
              <s key={i} data-ink className="ink-strike">
                {inner}
              </s>
            );
          case "__":
            return (
              <span key={i} data-ink className="ink-underline">
                {inner}
              </span>
            );
          default:
            return (
              <mark key={i} data-ink className="ink-mark">
                {inner}
              </mark>
            );
        }
      })}
    </>
  );
}

/** The same text without any marks, for metadata and other plain text. */
export function plainText(text: string) {
  return text.replace(/==(.+?)==|\(\((.+?)\)\)|~~(.+?)~~|__(.+?)__/g, (...m) =>
    m.slice(1, 5).find(Boolean),
  );
}
