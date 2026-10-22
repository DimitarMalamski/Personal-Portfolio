/*
 * A rose curve r = cos(k/d · θ) used as each project's fingerprint.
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

export default function RoseCurve({
  name,
  size = 28,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="-1 -1 2 2"
      width={size}
      height={size}
      aria-hidden
      className={className}
    >
      <path
        d={rosePath(name, 0, 0, 0.92)}
        fill="none"
        stroke="var(--trace)"
        strokeWidth={1.2}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
