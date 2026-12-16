"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/*
 * The "open all steps" / "close all steps" control after a proof's steps
 * (ProofSteps). It needs JavaScript, so it is not rendered on the server.
 * It also opens every step before printing (and closes them again after),
 * and opens a closed step when a link points at a figure inside it.
 */

const noop = () => () => {};

function stepsOf(target: string) {
  return [
    ...document.querySelectorAll<HTMLDetailsElement>(
      `#${target} details.step-details`,
    ),
  ];
}

export default function ProofStepsControl({ target }: { target: string }) {
  const hydrated = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const [allOpen, setAllOpen] = useState(false);

  useEffect(() => {
    const root = document.getElementById(target);
    if (!root) return;
    const sync = () => setAllOpen(stepsOf(target).every((d) => d.open));
    // "toggle" does not bubble, so listen while it passes down.
    root.addEventListener("toggle", sync, true);

    let closed: HTMLDetailsElement[] = [];
    const beforePrint = () => {
      closed = stepsOf(target).filter((d) => !d.open);
      closed.forEach((d) => (d.open = true));
    };
    const afterPrint = () => {
      closed.forEach((d) => (d.open = false));
      closed = [];
    };

    const reveal = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      const step = el?.closest("details");
      if (el && step && !step.open && root.contains(step)) {
        step.open = true;
        el.scrollIntoView();
      }
    };
    reveal();

    window.addEventListener("beforeprint", beforePrint);
    window.addEventListener("afterprint", afterPrint);
    window.addEventListener("hashchange", reveal);
    return () => {
      root.removeEventListener("toggle", sync, true);
      window.removeEventListener("beforeprint", beforePrint);
      window.removeEventListener("afterprint", afterPrint);
      window.removeEventListener("hashchange", reveal);
    };
  }, [target]);

  if (!hydrated) return null;
  return (
    <button
      type="button"
      className="steps-all cursor-pointer text-pen underline decoration-pen/40 underline-offset-4 hover:decoration-pen"
      onClick={() => {
        const open = !allOpen;
        stepsOf(target).forEach((d) => (d.open = open));
      }}
    >
      {allOpen ? "close all steps" : "open all steps"}
    </button>
  );
}
