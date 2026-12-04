"use client";

import Image from "next/image";
import { useState } from "react";
import type { Screenshot } from "@/data/builds";

/*
 * A screenshot drawn in pen ink, like a plate's (the --shot-* treatment):
 * it shows in its real colours on hover or keyboard focus, and a tap (or
 * a click) toggles the colour. A small hand tag says so on the lead
 * screenshot. Without JavaScript it stays in ink, colour on hover.
 */
export default function InkShot({
  shot,
  alt,
  tag = false,
  priority = false,
  sizes,
}: {
  shot: Screenshot;
  alt: string;
  /** Show the "hover for colour" tag. */
  tag?: boolean;
  priority?: boolean;
  sizes: string;
}) {
  const [colour, setColour] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={colour}
      onClick={() => setColour((c) => !c)}
      className={shot.dark ? "ink-shot ink-shot-dark" : "ink-shot"}
    >
      <Image
        src={shot.src}
        alt={alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        priority={priority}
      />
      <span className="sr-only">, in colour</span>
      <span className="ink-shot-veil" />
      {tag && (
        <span aria-hidden className="ink-shot-tag hand-note">
          <span className="hover">hover for colour</span>
          <span className="tap">tap for colour</span>
        </span>
      )}
    </button>
  );
}
