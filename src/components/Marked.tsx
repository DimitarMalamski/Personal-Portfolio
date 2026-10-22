import { Fragment } from "react";

/**
 * Renders text with ==highlighted== parts as highlighter marks. Used for the
 * key results in project texts, so the eye lands on the numbers first.
 */
export default function Marked({ text }: { text: string }) {
  const parts = text.split(/==(.+?)==/);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <mark key={i} data-ink className="ink-mark">
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** The same text without the ==marks==, for metadata and other plain text. */
export function plainText(text: string) {
  return text.replace(/==(.+?)==/g, "$1");
}
