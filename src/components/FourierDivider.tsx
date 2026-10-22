import { NotebookColumn } from "@/components/Paper";

/*
 * Section dividers that are a Fourier series: the square wave
 *   f(x) = (4/π) · Σ sin(k·x) / k   over odd k,
 * cut off after `terms` terms. Each divider down the page adds terms, so
 * the line turns from a sine wave into an (almost) square wave by §4.
 */

const W = 600;
const H = 44;
const PERIODS = 3;

function partialSum(terms: number) {
  const steps = 600;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * PERIODS * 2 * Math.PI;
    let sum = 0;
    for (let n = 0; n < terms; n++) {
      const k = 2 * n + 1;
      sum += Math.sin(k * x) / k;
    }
    const y = H / 2 - (4 / Math.PI) * sum * 13;
    d += `${i ? "L" : "M"}${((i / steps) * W).toFixed(1)} ${y.toFixed(2)}`;
  }
  return d;
}

export default function FourierDivider({ terms }: { terms: number }) {
  return (
    <div className="px-6" aria-hidden>
      <NotebookColumn>
        <div data-ink className="ink-line flex max-w-[38rem] items-center gap-3">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-8 w-full sm:h-11">
            <path
              d={partialSum(terms)}
              pathLength={1}
              fill="none"
              stroke="var(--pen)"
              strokeWidth={1.4}
              strokeLinejoin="round"
              opacity={0.7}
            />
          </svg>
          <span className="shrink-0 text-[0.875rem] italic text-graphite">
            n = {terms}
          </span>
        </div>
      </NotebookColumn>
    </div>
  );
}
