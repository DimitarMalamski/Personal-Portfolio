import { projects } from "@/data/projects";

/*
 * A rose curve r = cos(k/d · θ) used as each project's fingerprint
 * in the §2 graph.
 * Each project gets its own flower from a fixed set of roses that look
 * clearly different, even at the graph's small size. A small hash of the
 * project's slug picks one; if an older project already has it, the next
 * free one is used. Oldest projects choose first, so adding a new project
 * never changes an existing flower.
 */

/** k/d pairs: 3, 4, 5 and 8 thin petals, then fuller, overlapping roses. */
const ROSES = [
  [3, 1],
  [2, 1],
  [5, 1],
  [4, 1],
  [3, 2],
  [5, 2],
  [2, 3],
  [5, 3],
] as const;

function hash(name: string) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 997;
  return h % ROSES.length;
}

const assigned = new Map<string, number>();
for (const p of [...projects].sort((a, b) => a.start - b.start)) {
  let i = hash(p.slug);
  // With more projects than roses, the extra ones share (add a rose above).
  for (let n = 0; n < ROSES.length; n++) {
    if (![...assigned.values()].includes(i)) break;
    i = (i + 1) % ROSES.length;
  }
  assigned.set(p.slug, i);
}

function roseParams(name: string) {
  const [k, d] = ROSES[assigned.get(name) ?? hash(name)];
  return { k, d };
}

export function rosePath(name: string, cx: number, cy: number, r: number) {
  const { k, d } = roseParams(name);
  const steps = 360;
  let path = "";
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * 2 * Math.PI * d;
    const rr = r * Math.cos((k / d) * theta);
    const x = cx + rr * Math.cos(theta);
    const y = cy + rr * Math.sin(theta);
    path += `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return path;
}

/**
 * r = cos(k·θ) for odd k: a k-petal rose with one petal pointing up, as on
 * the favicon (src/app/icon.svg is the same curve with k = 3).
 */
export function oddRosePath(k: number, cx: number, cy: number, r: number) {
  const steps = 90;
  let path = "";
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI;
    const rr = r * Math.cos(k * theta);
    // Rotate by -90° so the first petal points up.
    const x = cx + rr * Math.sin(theta);
    const y = cy - rr * Math.cos(theta);
    path += `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return `${path}Z`;
}
