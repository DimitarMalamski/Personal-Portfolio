"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Card } from "@/features/method/cards";
import {
  CARD_H,
  EDGES,
  H,
  RUN,
  RUN_END,
  W,
  modelName,
  startPositions,
  wire,
  type Positions,
} from "@/features/method/flow";

/*
 * Figure A.1 as a canvas (spec 0009), from xl up: cards on the graph paper
 * joined by wires, like a node editor. Click a card for its details, drag
 * it around, or run an example change and watch it travel. Everything is
 * drawn in the figure's own units (W × H) and scaled with the page
 * (`--u`, one unit in pixels), so it is complete before JavaScript runs.
 */

const ICONS: Record<string, React.ReactNode> = {
  request: <path d="M3 4h10M3 8h7M3 12h5" />,
  scout: (
    <>
      <circle cx="7" cy="7" r="4.2" />
      <path d="M10.2 10.2 14 14" />
    </>
  ),
  director: <path d="M4 2h6l3 3v9H4zM6 8h5M6 11h4" />,
  gate1: <path d="M3 8.5 6.5 12 13 4" />,
  builder: <path d="m6 4-4 4 4 4M10 4l4 4-4 4" />,
  critic: (
    <>
      <path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" />
      <circle cx="8" cy="8" r="2" />
    </>
  ),
  facts: <path d="M3 2.5h10v11H3zM5.5 8l2 2 3-4" />,
  gate2: (
    <>
      <circle cx="4" cy="3.5" r="1.6" />
      <circle cx="4" cy="12.5" r="1.6" />
      <circle cx="12" cy="8" r="1.6" />
      <path d="M4 5v6M4 5c0 3 3 3 6.4 3" />
    </>
  ),
};

export function CardIcon({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[id]}
    </svg>
  );
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function AgentCanvas({ cards }: { cards: Card[] }) {
  const [pos, setPos] = useState<Positions>(startPositions);
  const [open, setOpen] = useState<string | null>(null);
  const [busy, setBusy] = useState<Set<string>>(new Set());
  const [done, setDone] = useState<Set<string>>(new Set());
  const [hot, setHot] = useState<Set<string>>(new Set());
  const [log, setLog] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const paths = useRef<Record<string, SVGPathElement | null>>({});
  const tokens = useRef<SVGGElement>(null);
  const drag = useRef<{
    id: string;
    x: number;
    y: number;
    start: { x: number; y: number };
    moved: boolean;
  } | null>(null);
  const run = useRef(0);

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

  useEffect(() => () => void (run.current += 1), []);

  const unit = () => (box.current?.clientWidth ?? W) / W;

  const onPointerDown = (id: string) => (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = {
      id,
      x: e.clientX,
      y: e.clientY,
      start: pos[id],
      moved: false,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const u = unit();
    const dx = (e.clientX - d.x) / u;
    const dy = (e.clientY - d.y) / u;
    if (!d.moved && Math.hypot(dx, dy) < 4) return;
    d.moved = true;
    const w = cards.find((c) => c.id === d.id)!.w;
    setPos((p) => ({
      ...p,
      [d.id]: {
        x: Math.round(Math.max(0, Math.min(W - w, d.start.x + dx))),
        y: Math.round(Math.max(0, Math.min(H - CARD_H - 40, d.start.y + dy))),
      },
    }));
  };
  const onPointerUp = () => {
    // A drag is not a click: keep the moved flag until the click is handled.
    setTimeout(() => (drag.current = null));
  };
  const onCardClick = (id: string) => () => {
    if (drag.current?.moved) return;
    setOpen((o) => (o === id ? null : id));
  };

  async function travel(ids: string[], me: number) {
    setHot(new Set(ids));
    const g = tokens.current;
    await Promise.all(
      ids.map(
        (id) =>
          new Promise<void>((res) => {
            const path = paths.current[id];
            if (!path || !g) return res();
            const dot = document.createElementNS(
              "http://www.w3.org/2000/svg",
              "circle",
            );
            dot.setAttribute("r", "6");
            dot.setAttribute("class", "agent-token");
            g.appendChild(dot);
            const L = path.getTotalLength();
            const T = Math.max(500, L * 2.2);
            const t0 = performance.now();
            const step = (now: number) => {
              if (run.current !== me) return (dot.remove(), res());
              const k = Math.min(1, (now - t0) / T);
              const p = path.getPointAtLength(L * k);
              dot.setAttribute("cx", String(p.x));
              dot.setAttribute("cy", String(p.y));
              if (k < 1) requestAnimationFrame(step);
              else {
                dot.remove();
                res();
              }
            };
            requestAnimationFrame(step);
          }),
      ),
    );
    setHot(new Set());
  }

  async function start() {
    const me = ++run.current;
    setOpen(null);
    setDone(new Set());
    setBusy(new Set());
    setLog([]);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLog([...RUN.flatMap((s) => ("log" in s ? s.log : [])), RUN_END]);
      setDone(new Set(cards.map((c) => c.id)));
      return;
    }
    setRunning(true);
    for (const s of RUN) {
      if (run.current !== me) return;
      if ("travel" in s) {
        await travel(s.travel, me);
        continue;
      }
      if (s.again)
        setDone((d) => new Set([...d].filter((id) => !s.work.includes(id))));
      setBusy(new Set(s.work));
      setLog((l) => [...l, ...s.log]);
      await wait(s.gate ? 1300 : 1100);
      if (run.current !== me) return;
      setBusy(new Set());
      setDone((d) => new Set([...d, ...s.work]));
    }
    setLog((l) => [...l, RUN_END]);
    setRunning(false);
  }

  function reset() {
    run.current += 1;
    setRunning(false);
    setBusy(new Set());
    setDone(new Set());
    setHot(new Set());
    setLog([]);
    setPos(startPositions());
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
              onPointerDown={onPointerDown(c.id)}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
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
          onClick={start}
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
          log.map((l, i) => (
            <li key={i} className={l.startsWith("gate") ? "is-gate" : ""}>
              {l}
            </li>
          ))
        )}
      </ol>
    </div>
  );
}

/** A card's details: its job, tools, what it may change and its model. */
export function Details({ card }: { card: Card }) {
  return (
    <dl className="agent-details-list">
      {card.job && (
        <div>
          <dt>Job</dt>
          <dd>{card.job}</dd>
        </div>
      )}
      {card.kind === "agent" && (
        <div>
          <dt>Tools</dt>
          <dd className="agent-chips">
            {card.tools === null ? (
              <span>Every tool the session has</span>
            ) : (
              card.tools?.map((t) => (
                <span key={t} className="agent-chip">
                  {t}
                </span>
              ))
            )}
            {card.without?.map((t) => (
              <s key={t} className="agent-chip is-off">
                <span className="sr-only">not </span>
                {t}
              </s>
            ))}
          </dd>
        </div>
      )}
      {card.canChange && (
        <div>
          <dt>Can change</dt>
          <dd>{card.canChange}</dd>
        </div>
      )}
      {card.model && (
        <div>
          <dt>Model</dt>
          <dd>{modelName(card.model, true)}</dd>
        </div>
      )}
      {card.rows?.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
