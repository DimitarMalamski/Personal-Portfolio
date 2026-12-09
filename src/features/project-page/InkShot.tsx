"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import type { Screenshot } from "@/data/builds";

const noop = () => () => {};

/*
 * A screenshot drawn in pen ink, like a plate's (the --shot-* treatment):
 * it shows in its real colours on hover or keyboard focus. A click or a
 * tap opens it large, in its real colours, in a dialog (Esc, the close
 * button or any click closes it). A small hand tag says
 * so on the lead screenshot. Without JavaScript it stays in ink, colour on
 * hover, and does not open.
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
  const dialog = useRef<HTMLDialogElement>(null);
  // Until the picture arrives the box is plain paper, not a block of pen
  // ink. Only once the page runs, so without JavaScript nothing waits.
  const ready = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className={shot.dark ? "ink-shot ink-shot-dark" : "ink-shot"}
        data-waiting={ready && !loaded ? "" : undefined}
      >
        <Image
          src={shot.src}
          alt={alt}
          width={shot.width}
          height={shot.height}
          sizes={sizes}
          priority={priority}
          ref={(img) => {
            if (img?.complete && img.naturalWidth) setLoaded(true);
          }}
          onLoad={() => setLoaded(true)}
        />
        <span className="sr-only">, open it large</span>
        <span className="ink-shot-veil" />
        {tag && (
          <span aria-hidden className="ink-shot-tag hand-note">
            <span className="hover">hover for colour, click to zoom</span>
            <span className="tap">tap to zoom</span>
          </span>
        )}
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        className="ink-shot-dialog"
        // Any click closes it, on the picture or outside it (zoom out).
        onClick={(e) => e.currentTarget.close()}
      >
        <Image
          src={shot.src}
          alt={alt}
          width={shot.width}
          height={shot.height}
          sizes="92vw"
          loading="lazy"
        />
        <form method="dialog">
          <button type="submit" className="ink-shot-close">
            Close
          </button>
        </form>
      </dialog>
    </>
  );
}
