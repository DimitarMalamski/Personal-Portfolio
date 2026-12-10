/*
 * Dates as decimal years, the unit the site's timelines use (the path
 * graph, the golden spiral): 1 September 2026 is about 2026.667.
 */

/** A date as a decimal year. */
export function decimalYear(d: Date) {
  return d.getFullYear() + (d.getMonth() + (d.getDate() - 1) / 31) / 12;
}

type TermState = "done" | "now" | "later";

/**
 * Done once its end has passed, now while today falls in it, otherwise
 * still to come. A term without dates stays "still to come" until its
 * dates are added.
 */
export function termState(
  t: { from?: number; to?: number },
  today: number,
): TermState {
  if (t.to === undefined || t.from === undefined) return "later";
  if (today >= t.to) return "done";
  if (today >= t.from) return "now";
  return "later";
}
