"use client";

import { useState } from "react";

/**
 * Copies `text` to the clipboard and answers with a handwritten "copied!".
 * The confirmation is also announced to screen readers.
 */
export default function CopyButton({
  text,
  label,
  className = "",
}: {
  text: string;
  label: string;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      // Older or locked-down browsers: copy through a hidden text field.
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      ok = document.execCommand("copy");
      field.remove();
    }
    setState(ok ? "copied" : "failed");
    setTimeout(() => setState("idle"), 2200);
  };

  return (
    <span className="inline-flex items-baseline gap-2">
      <button
        type="button"
        onClick={copy}
        className={`rounded-sm border border-rule px-2 py-0.5 text-[0.875rem] text-graphite transition-colors hover:border-ink hover:text-ink ${className}`}
      >
        {label}
      </button>
      <span role="status" className="hand-note text-[1.3rem] leading-none text-pen">
        {state === "copied" ? "copied!" : state === "failed" ? "couldn’t copy" : ""}
      </span>
    </span>
  );
}
