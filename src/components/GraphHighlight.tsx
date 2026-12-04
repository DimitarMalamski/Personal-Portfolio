"use client";

import { useEffect, useRef } from "react";

/*
 * Hovering over or focusing a node in the lemma graph lights up what led
 * to it (all its ancestors and the arrows between them) and dims the
 * rest. Without JavaScript the graph simply shows everything.
 *
 * With `scope` (the id of an element around the graph and its
 * statements, §2), it works both ways: hovering or focusing a statement
 * marked `data-statement="<node id>"` lights its node, and lighting a node
 * marks its statement while the other statements step back to graphite.
 */
export default function GraphHighlight({
  className,
  scope,
  children,
}: {
  className?: string;
  scope?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const graph = ref.current;
    if (!graph) return;
    const root = (scope && document.getElementById(scope)) || graph;

    const statements = () =>
      root.querySelectorAll<HTMLElement>("[data-statement]");

    const clear = () => {
      delete graph.dataset.active;
      delete root.dataset.statementActive;
      root
        .querySelectorAll(".is-on")
        .forEach((el) => el.classList.remove("is-on"));      graph
        .querySelectorAll("[data-hint]")
        .forEach((el) => el.removeAttribute("data-hint"));
    };

    const light = (id: string) => {
      // Walk the arrows back to every ancestor.
      const usesOf = new Map<string, string[]>();
      graph.querySelectorAll("[data-node]").forEach((n) => {
        usesOf.set(
          n.getAttribute("data-node")!,
          (n.getAttribute("data-uses") ?? "").split(" ").filter(Boolean),
        );
      });
      const on = new Set<string>();
      const stack = [id];
      while (stack.length) {
        const next = stack.pop()!;
        if (on.has(next)) continue;
        on.add(next);
        stack.push(...(usesOf.get(next) ?? []));
      }

      clear();
      graph.dataset.active = "";
      graph.querySelectorAll("[data-node]").forEach((n) => {
        if (on.has(n.getAttribute("data-node")!)) n.classList.add("is-on");
      });
      graph.querySelectorAll("[data-edge-to]").forEach((e) => {
        const from = e.getAttribute("data-edge-from")!;
        const to = e.getAttribute("data-edge-to")!;
        if (on.has(from) && on.has(to)) e.classList.add("is-on");
      });
      // A lit node outside the scroll frame: no scrolling, but the button
      // that would bring it into view turns to pen.
      const frame = graph.querySelector(".graph-scroll");
      const box = graph
        .querySelector(`.lemma-graph-wide [data-node="${id}"]`)
        ?.getBoundingClientRect();
      if (frame && box && box.width) {
        const f = frame.getBoundingClientRect();
        const mid = box.left + box.width / 2;
        const to = mid < f.left ? "back" : mid > f.right ? "forward" : null;
        if (to)
          graph.querySelector(`[data-to="${to}"]`)?.setAttribute("data-hint", "");
      }
      // Only the statement of the node itself is marked.
      const own = [...statements()].find((s) => s.dataset.statement === id);
      if (own) {
        root.dataset.statementActive = "";
        own.classList.add("is-on");
      }
    };

    const show = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return clear();
      const node = graph.contains(target)
        ? target.closest<HTMLElement>("[data-node]")
        : null;
      const statement = scope
        ? target.closest<HTMLElement>("[data-statement]")
        : null;
      const id = node?.dataset.node ?? statement?.dataset.statement;
      if (id) light(id);
      else clear();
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
  }, [scope]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
