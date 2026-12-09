"use client";

import { useEffect, useRef, useState } from "react";

/*
 * §4's paper plane, drawn in pen: a link to the email. Clicked (or Enter),
 * it flies off up and to the right, a hand note says it is on its way,
 * then the email app opens; a few seconds later it is back, ready to be
 * sent again. With reduced motion, or without JavaScript, it is a plain
 * link that opens the email at once. It draws itself once as it scrolls
 * into view (ink-draw, see InkReveal).
 */

const FLIGHT_MS = 1000;
const BACK_MS = 3200;

type Flight = "idle" | "flying" | "back";

export default function PaperPlane({
  href,
  className = "",
}: {
  href: string;
  className?: string;
}) {
  const [flight, setFlight] = useState<Flight>("idle");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const send = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // A new tab or window, or reduced motion: just follow the link.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    if (flight === "flying") return;
    setFlight("flying");
    timers.current.push(
      window.setTimeout(() => {
        window.location.href = href;
      }, FLIGHT_MS),
      window.setTimeout(() => setFlight("back"), BACK_MS),
    );
  };

  return (
    <div className={`paper-plane ${className}`} data-flight={flight}>
      <a
        href={href}
        onClick={send}
        aria-label="Send me an email, click to send it"
        className="plane-link"
      >
        <span aria-hidden data-ink className="plane-ink ink-draw">
          <svg
            className="plane-svg"
            viewBox="-10 0 390 212"
            fill="none"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <path className="plane-loop" d="M10 120 C-20 150 30 190 60 160" />
            <path pathLength={1} d="M10 120 L370 10 L210 200 L170 130 Z" />
            <path
              pathLength={1}
              style={{ transitionDelay: "450ms" }}
              d="M370 10 L170 130"
            />
            <path
              pathLength={1}
              style={{ transitionDelay: "650ms" }}
              d="M170 130 L150 185 L210 200"
            />
          </svg>
          <span className="plane-cue note-text">click to send it ↑</span>
        </span>
      </a>
      <p aria-live="polite" className="plane-msg hand-note">
        {flight === "flying" ? "off it goes · opening your email…" : ""}
      </p>
    </div>
  );
}
