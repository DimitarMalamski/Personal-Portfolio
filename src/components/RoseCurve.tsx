/*
 * A rose curve r = cos(k/d · θ) used as each project's fingerprint
 * in the §2 graph.
 * k and d come from a small hash of the project name, so every project
 * always gets the same flower.
 */

function roseParams(name: string) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 997;
  const d = 1 + (h % 3);
  let k = 3 + (h % 5);
  // k = d would give a plain circle, so step to the next petal count.
  if (k === d) k += 1;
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
