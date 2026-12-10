import { describe, expect, it } from "vitest";
import { pathEvents, pathNote, pathYears } from "@/data/path";
import { layoutPath } from "@/features/hero/pathGraphLayout";

const events = [...pathEvents]
  .sort((a, b) => a.at - b.at)
  .map((e) => ({ ...e, noteText: pathNote(e) }));

type Box = { x: number; y: number; w: number; h: number };
const overlap = (a: Box, b: Box) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

describe("Figure 0 layout", () => {
  for (const [width, height, compact] of [
    // The sizes PathGraph draws: phone, tablet, laptop, wide.
    [360, 300, true],
    [660, 480, false],
    [760, 480, false],
    [960, 480, false],
    [1180, 480, false],
  ] as const) {
    const layout = layoutPath({
      events,
      ...pathYears,
      now: 2026.94,
      width,
      height,
      compact,
    });

    it(`places every event once (${width}px)`, () => {
      expect(layout.events.map((e) => e.event.id)).toEqual(
        events.map((e) => e.id),
      );
    });

    it(`events after now are on the dashed part (${width}px)`, () => {
      for (const e of layout.events)
        expect(e.future).toBe(e.event.at > 2026.94);
    });

    it(`dots go left to right in time (${width}px)`, () => {
      const xs = layout.events.map((e) => e.x);
      expect(xs).toEqual([...xs].sort((a, b) => a - b));
    });

    if (!compact) {
      it("no label covers another", () => {
        const boxes = layout.events.map((e) => e.box);
        for (let i = 0; i < boxes.length; i++)
          for (let j = i + 1; j < boxes.length; j++)
            expect(overlap(boxes[i], boxes[j]), `${i} and ${j}`).toBe(false);
      });
    }
  }
});
