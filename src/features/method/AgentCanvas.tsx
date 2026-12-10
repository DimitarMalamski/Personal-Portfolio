"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CardIcon, Details } from "@/features/method/AgentDetails";
import type { Card } from "@/features/method/cards";
import { EDGES, H, W, modelName, wire } from "@/features/method/flow";
import { useDragCards } from "@/features/method/useDragCards";
import { useExampleRun } from "@/features/method/useExampleRun";

/*
 * Figure A.1 as a canvas (spec 0009), from xl up: cards on the graph paper
 * joined by wires, like a node editor. Click a card for its details, drag
 * it around, or run an example change and watch it travel. Everything is
 * drawn in the figure's own units (W × H) and scaled with the page
 * (`--u`, one unit in pixels), so it is complete before JavaScript runs.
 */

export default function AgentCanvas({ cards }: { cards: Card[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const paths = useRef<Record<string, SVGPathElement | null>>({});
  const tokens = useRef<SVGGElement>(null);
  const unit = () => (box.current?.clientWidth ?? W) / W;
  const { pos, handlers, wasDragged, resetPositions } = useDragCards(
    Object.fromEntries(cards.map((c) => [c.id, c.w])),
    unit,
  );
  const { busy, done, hot, log, running, start, stop } = useExampleRun(
    cards.map((c) => c.id),
    paths,
    tokens,
  );

  // The details card sits beside its card, inside the figure.
  useLayoutEffect(() => {
    const p = panel.current;
    const b = box.current;
    const card = open && b?.querySelector<HTMLElement>(`[data-card="${open}"]`);
    if (!p || !b || !card) return;
    const bb = b.getBoundingClientRect();
    const r = card.getBoundingClientRect();
    const gap = 14;
    let left = r.right - bb.left + gap;
    if (left + p.offsetWidth > bb.width)
      left = r.left - bb.left - p.offsetWidth - gap;
    const top = Math.min(r.top - bb.top, bb.height - p.offsetHeight - 8);
    p.style.left = `${Math.max(8, left)}px`;
    p.style.top = `${Math.max(8, top)}px`;
  }, [open, pos]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onCardClick = (id: string) => () => {
    if (wasDragged()) return;
    setOpen((o) => (o === id ? null : id));
  };

  function runChange() {
    setOpen(null);
    void start();
  }

  function reset() {
    stop();
    resetPositions();
  }

  const card = cards.find((c) => c.id === open);

  return (
    <div className="agent-canvas-wrap">
      <div
        ref={box}
        className="agent-canvas-box"
        onPointerDown={(e) => {
          if (!(e.target as Element).closest(".agent-card, .agent-details"))
            setOpen(null);
        }}
      >
        <div className="agent-canvas">
          <svg className="agent-wires" viewBox={`0 0 ${W} ${H}`} aria-hidden>
            {EDGES.map((e) => {
              const w = wire(e, pos);
              return (
                <g key={e.id}>
                  <path
                    ref={(el) => {
                      paths.current[e.id] = el;
                    }}
                    d={w.d}
                    className={`agent-wire ${e.kind ? `agent-wire-${e.kind}` : ""} ${hot.has(e.id) ? "is-hot" : ""}`}
                  />
                  {e.label && (
                    <text
                      x={w.mid.x + (e.id === "request-scout" ? -30 : 0)}
                      y={
                        w.mid.y +
                        (e.kind === "loop"
                          ? 24
                          : e.id === "request-scout"
                            ? -6
                            : 20)
                      }
                      textAnchor="middle"
                      className={`agent-wire-label ${e.kind === "loop" ? "is-red" : ""}`}
                    >
                      {e.label}
                    </text>
                  )}
                </g>
              );
            })}
            <g ref={tokens} />
          </svg>

          {cards.map((c) => (
            <button
              key={c.id}
              type="button"
              data-card={c.id}
              aria-expanded={open === c.id}
              aria-controls="agent-details"
              className={[
                "agent-card",
                `agent-card-${c.kind}`,
                c.optional ? "is-optional" : "",
                open === c.id ? "is-open" : "",
                busy.has(c.id) ? "is-busy" : "",
                done.has(c.id) ? "is-done" : "",
              ].join(" ")}
              style={
                {
                  left: `${(pos[c.id].x / W) * 100}%`,
                  top: `${(pos[c.id].y / H) * 100}%`,
                  "--w": c.w,
                } as React.CSSProperties
              }
              {...handlers(c.id)}
              onClick={onCardClick(c.id)}
            >
              <span className="agent-card-head">
                <span className="agent-card-icon">
                  <CardIcon id={c.id} />
                </span>
                <span className="agent-card-title">{c.title}</span>
                {c.model && (
                  <span className="agent-card-model">{modelName(c.model)}</span>
                )}
              </span>
              <span className="agent-card-line">
                {c.kind === "request" ? (
                  <span className="hand-note">{c.line}</span>
                ) : (
                  c.line
                )}
                {c.gate && (
                  <span className="agent-gate-tag hand-note">
                    gate {c.gate}
                  </span>
                )}
              </span>
              <span aria-hidden className="agent-card-tick">
                ✓
              </span>
              {(["l", "r", "t", "b"] as const).map((s) => (
                <span
                  key={s}
                  aria-hidden
                  className={`agent-port agent-port-${s}`}
                />
              ))}
            </button>
          ))}
        </div>

        <aside
          ref={panel}
          id="agent-details"
          aria-live="polite"
          className={`agent-details ${card ? "is-open" : ""}`}
        >
          {card && (
            <>
              <button
                type="button"
                aria-label="Close"
                className="agent-details-close"
                onClick={() => setOpen(null)}
              >
                ×
              </button>
              <p className="agent-details-title">{card.title}</p>
              <p className="agent-details-role">{card.role}</p>
              <Details card={card} />
            </>
          )}
        </aside>
      </div>

      <div className="agent-run">
        <button
          type="button"
          className="agent-run-button"
          onClick={runChange}
          disabled={running}
        >
          <span aria-hidden>▶</span> Run a change
        </button>
        <button type="button" className="agent-run-reset" onClick={reset}>
          reset
        </button>
        <span className="hand-note agent-run-note">
          an example run, step by step
        </span>
      </div>
      <ol className="agent-log" aria-live="polite">
        {log.length === 0 ? (
          <li className="agent-log-idle">waiting for a request…</li>
        ) : (
          log.map(([who, what], i) => (
            <li key={i} className={who.startsWith("gate") ? "is-gate" : ""}>
              <span className="agent-log-who">{who}</span>
              <span>{what}</span>
            </li>
          ))
        )}
      </ol>
    </div>
  );
}
