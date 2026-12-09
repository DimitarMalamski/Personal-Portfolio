"use client";

import { useState } from "react";

type State = "idle" | "copied" | "failed";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older or locked-down browsers: copy through a hidden text field.
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    return ok;
  }
}

/** Two overlapping sheets, drawn in pen like the reference icons. */
function CopyIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="8" y="8" width="12" height="13" rx="1.5" />
      <path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v10A1.5 1.5 0 0 0 5.5 17H8" />
    </svg>
  );
}

/**
 * Copies `text` to the clipboard and answers with a handwritten "copied!".
 * The confirmation is also announced to screen readers.
 *
 * `hand`: a small copy icon and the word "copy" in the owner's hand (the
 * Email row in §4), which itself turns into "copied!" for a moment.
 * `label` is then the button's accessible name.
 */
export default function CopyButton({
  text,
  label,
  className = "",
  hand = false,
}: {
  text: string;
  label: string;
  className?: string;
  hand?: boolean;
}) {
  const [state, setState] = useState<State>("idle");

  const copy = async () => {
    const ok = await copyText(text);
    setState(ok ? "copied" : "failed");
    setTimeout(() => setState("idle"), hand ? 1800 : 2200);
  };

  const reply =
    state === "copied" ? "copied!" : state === "failed" ? "couldn’t copy" : "";

  if (hand) {
    return (
      <span className={`copy-hand ${className}`}>
        <button
          type="button"
          onClick={copy}
          aria-label={label}
          data-state={state}
        >
          <CopyIcon />
          <span aria-hidden className="hand-note">
            {reply || "copy"}
          </span>
        </button>
        {/* Outside the button: a button's contents are not read out. */}
        <span role="status" className="sr-only">
          {reply}
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-baseline gap-2">
      <button
        type="button"
        onClick={copy}
        className={`rounded-sm border border-rule px-2 py-0.5 text-[0.875rem] text-graphite transition-colors hover:border-ink hover:text-ink ${className}`}
      >
        {label}
      </button>
      <span
        role="status"
        className="hand-note text-[1.3rem] leading-none text-pen"
      >
        {reply}
      </span>
    </span>
  );
}
