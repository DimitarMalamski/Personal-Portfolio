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

/** A hand-drawn loop around the text, left slightly open like a real pen. */
export function Circled({ children }: { children: React.ReactNode }) {
  return (
    <span data-ink className="ink-circle">
      {children}
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden>
        <path
          d="M10 5 C 40 -1, 92 0, 97 13 C 100 26, 42 32, 7 25 C -3 19, 3 9, 22 3"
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
