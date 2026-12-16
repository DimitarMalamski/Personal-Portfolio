import { useEffect, useRef, useState } from "react";
import { RUN, RUN_END, type LogLine } from "@/features/method/flow";

/*
 * The example run of Figure A.1: step by step, a red dot travels each wire
 * (drawn into `tokens`, along the paths in `paths`), the cards at work
 * pulse and are then ticked, and the log grows. With reduced motion the
 * whole log shows at once. Starting again or resetting cancels a run.
 */

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function useExampleRun(
  allCards: string[],
  paths: React.RefObject<Record<string, SVGPathElement | null>>,
  tokens: React.RefObject<SVGGElement | null>,
) {
  const [busy, setBusy] = useState<Set<string>>(new Set());
  const [done, setDone] = useState<Set<string>>(new Set());
  const [hot, setHot] = useState<Set<string>>(new Set());
  const [log, setLog] = useState<LogLine[]>([]);
  const [running, setRunning] = useState(false);
  const run = useRef(0);

  useEffect(() => () => void (run.current += 1), []);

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

  function clear() {
    setBusy(new Set());
    setDone(new Set());
    setHot(new Set());
    setLog([]);
  }

  async function start() {
    const me = ++run.current;
    clear();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLog([...RUN.flatMap((s) => ("log" in s ? s.log : [])), RUN_END]);
      setDone(new Set(allCards));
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

  function stop() {
    run.current += 1;
    setRunning(false);
    clear();
  }

  return { busy, done, hot, log, running, start, stop };
}
