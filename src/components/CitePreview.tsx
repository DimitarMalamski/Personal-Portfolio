"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";

/*
 * A cross-reference ("Axiom A.3") that shows the cited statement on a
 * small paper slip on hover or keyboard focus, like flipping back in a
 * paper. The slip is always in the page, hidden, and describes the link,
 * so screen readers get the cited text. It closes on Escape, when focus
 * leaves and when the pointer leaves (the pointer may rest on the slip).
 * Without JavaScript, or on touch, it is a plain link.
 */

export type CitedStatement = {
  /** "Axiom A.3 (Fontys ICT)" */
  heading: string;
  text: string;
  /** A second, quieter line (a problem's status). */
  note?: string;
  italic?: boolean;
};

export default function CitePreview({
  href,
  className,
  cited,
  children,
}: {
  href: string;
  className?: string;
  cited: CitedStatement;
  children: React.ReactNode;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <span
      className="cite-wrap relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") setOpen(true);
      }}
      onPointerLeave={() => setOpen(false)}
    >
      <Link
        href={href}
        className={className}
        aria-describedby={id}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) setOpen(true);
        }}
        onBlur={() => setOpen(false)}
      >
        {children}
      </Link>
      <span id={id} role="tooltip" hidden={!open} className="cite-slip">
        <span className="cite-slip-paper">
          <span className="smallcaps block text-[0.8125rem] text-graphite">
            {cited.heading}
          </span>
          <span className={`block text-ink ${cited.italic ? "italic" : ""}`}>
            {cited.text}
          </span>
          {cited.note && (
            <span className="mt-1 block text-[0.8125rem] text-graphite">
              {cited.note}
            </span>
          )}
        </span>
      </span>
    </span>
  );
}
