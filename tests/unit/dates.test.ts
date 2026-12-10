import { describe, expect, it } from "vitest";
import { fontysTerms } from "@/data/profile";
import { decimalYear, termState } from "@/lib/dates";
import { monthYear } from "@/features/hero/pathGraphLayout";

describe("dates as decimal years", () => {
  it("1 January is the whole year, 1 July is about half way", () => {
    expect(decimalYear(new Date(2026, 0, 1))).toBe(2026);
    expect(decimalYear(new Date(2026, 6, 1))).toBeCloseTo(2026.5, 6);
  });

  it("reads back as a month and year", () => {
    expect(monthYear(2026.94)).toBe("December 2026");
    expect(monthYear(2024.25)).toBe("April 2024");
  });
});

describe("semester states (§3 golden spiral)", () => {
  const first = fontysTerms[0];

  it("a semester is later before it starts, now during it, done after", () => {
    expect(termState(first, first.from! - 0.01)).toBe("later");
    expect(termState(first, first.from! + 0.01)).toBe("now");
    expect(termState(first, first.to!)).toBe("done");
  });

  it("a semester without dates is always later", () => {
    const undated = fontysTerms.find((t) => t.from === undefined)!;
    expect(termState(undated, 3000)).toBe("later");
  });

  it("there are eight semesters, numbered in order", () => {
    expect(fontysTerms.map((t) => t.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });
});
