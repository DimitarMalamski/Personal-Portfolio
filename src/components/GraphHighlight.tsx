"use client";

import { useEffect, useRef } from "react";

/*
 * Hovering over or focusing a node in the lemma graph lights up everything it
 * builds on (all its ancestors and the arrows between them) and dims the
 * rest. Without JavaScript the graph simply shows everything.
 */
export default function GraphHighlight({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const clear = () => {
      delete root.dataset.active;
      root
        .querySelectorAll(".is-on")
        .forEach((el) => el.classList.remove("is-on"));
    };

    const show = (target: EventTarget | null) => {
      const node =
        target instanceof Element ? target.closest("[data-node]") : null;
      if (!node) return clear();

      // Walk "builds on" links back to every ancestor.
      const usesOf = new Map<string, string[]>();
      root.querySelectorAll("[data-node]").forEach((n) => {
        usesOf.set(
          n.getAttribute("data-node")!,
          (n.getAttribute("data-uses") ?? "").split(" ").filter(Boolean),
        );
      });
      const on = new Set<string>();
      const stack = [node.getAttribute("data-node")!];
      while (stack.length) {
        const id = stack.pop()!;
        if (on.has(id)) continue;
        on.add(id);
        stack.push(...(usesOf.get(id) ?? []));
      }

      clear();
      root.dataset.active = "";
      root.querySelectorAll("[data-node]").forEach((n) => {
        if (on.has(n.getAttribute("data-node")!)) n.classList.add("is-on");
      });
      root.querySelectorAll("[data-edge-to]").forEach((e) => {
        const from = e.getAttribute("data-edge-from")!;
        const to = e.getAttribute("data-edge-to")!;
        if (on.has(from) && on.has(to)) e.classList.add("is-on");
      });
    };

    const onOver = (e: Event) => show(e.target);
    const onFocusOut = (e: FocusEvent) => {
      if (!root.contains(e.relatedTarget as Node | null)) clear();
    };
    root.addEventListener("pointerover", onOver);
    root.addEventListener("pointerleave", clear);
    root.addEventListener("focusin", onOver);
    root.addEventListener("focusout", onFocusOut);
    return () => {
      root.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", clear);
      root.removeEventListener("focusin", onOver);
      root.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
