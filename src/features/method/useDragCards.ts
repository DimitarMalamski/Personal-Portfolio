import { useRef, useState } from "react";
import {
  CARD_H,
  H,
  W,
  startPositions,
  type Positions,
} from "@/features/method/flow";

/*
 * Moving Figure A.1's cards with a pointer. Positions are in the figure's
 * units; `unit` gives one unit in pixels. A press that moves less than 4
 * units is a click, not a drag (see `wasDragged`).
 */
export function useDragCards(
  widths: Record<string, number>,
  unit: () => number,
) {
  const [pos, setPos] = useState<Positions>(startPositions);
  const drag = useRef<{
    id: string;
    x: number;
    y: number;
    start: { x: number; y: number };
    moved: boolean;
  } | null>(null);

  const handlers = (id: string) => ({
    onPointerDown: (e: React.PointerEvent) => {
      if (e.button !== 0) return;
      drag.current = {
        id,
        x: e.clientX,
        y: e.clientY,
        start: pos[id],
        moved: false,
      };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: React.PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const u = unit();
      const dx = (e.clientX - d.x) / u;
      const dy = (e.clientY - d.y) / u;
      if (!d.moved && Math.hypot(dx, dy) < 4) return;
      d.moved = true;
      setPos((p) => ({
        ...p,
        [d.id]: {
          x: Math.round(
            Math.max(0, Math.min(W - widths[d.id], d.start.x + dx)),
          ),
          y: Math.round(Math.max(0, Math.min(H - CARD_H - 40, d.start.y + dy))),
        },
      }));
    },
    // Keep the moved flag until the click that ends a drag is handled.
    onPointerUp: () => void setTimeout(() => (drag.current = null)),
  });

  return {
    pos,
    handlers,
    wasDragged: () => !!drag.current?.moved,
    resetPositions: () => setPos(startPositions()),
  };
}
