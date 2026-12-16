import { describe, expect, it } from "vitest";
import {
  ORIGINS,
  SIDES,
  squareLabel,
  squareNote,
} from "@/features/open-problems/spiral";

/* The golden spiral's squares and their words (spec 0006). */

describe("the golden spiral", () => {
  it("has Fibonacci sides, each the sum of the two before", () => {
    for (let i = 2; i < SIDES.length; i++)
      expect(SIDES[i]).toBe(SIDES[i - 1] + SIDES[i - 2]);
    expect(ORIGINS).toHaveLength(SIDES.length);
  });

  it("says what each square is, for the slip and for screen readers", () => {
    const now = {
      number: 4,
      name: "Media",
      projects: ["CareerPath"],
      state: "now" as const,
    };
    expect(squareNote(now)).toBe("CareerPath (now)");
    expect(squareNote({ number: 8, projects: [], state: "later" })).toBe(
      "still to come",
    );
    expect(squareLabel(now)).toBe("Semester 4: Media. CareerPath. Now.");
  });
});
