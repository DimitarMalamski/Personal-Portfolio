import Link from "next/link";

// A function with a jump at x = a: from the left it approaches one value,
// from the right another, so the limit at a does not exist.
const left = Array.from({ length: 41 }, (_, i) => {
  const x = 20 + i * 4.5;
  const y = 120 - 50 * Math.sin((i / 40) * (Math.PI / 2));
  return `${i ? "L" : "M"}${x} ${y.toFixed(1)}`;
}).join("");

const right = Array.from({ length: 41 }, (_, i) => {
  const x = 200 + i * 4.5;
  const y = 150 - 40 * Math.sin((i / 40) * Math.PI);
  return `${i ? "L" : "M"}${x} ${y.toFixed(1)}`;
}).join("");

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="graph-paper flex min-h-svh flex-col items-center justify-center px-6 pt-16 text-center outline-none"
    >
      <p className="flex items-center gap-3 text-3xl text-ink sm:text-4xl">
        <span className="inline-flex flex-col items-center leading-none">
          <span>lim</span>
          <span className="mt-1 text-sm italic text-graphite">
            x → this page
          </span>
        </span>
        <span>
          <i>f</i>(<i>x</i>)
        </span>
      </p>

      <svg
        viewBox="0 0 400 180"
        className="my-8 w-full max-w-sm"
        role="img"
        aria-label="A graph that jumps at one point, so the limit there does not exist"
      >
        <line x1="10" y1="165" x2="390" y2="165" stroke="var(--graphite)" />
        <line
          x1="200"
          y1="20"
          x2="200"
          y2="165"
          stroke="var(--rule)"
          strokeDasharray="4 4"
        />
        <text
          x="200"
          y="180"
          textAnchor="middle"
          fontSize="13"
          fill="var(--graphite)"
          fontStyle="italic"
        >
          a
        </text>
        <path d={left} fill="none" stroke="var(--pen)" strokeWidth="2.5" />
        <path d={right} fill="none" stroke="var(--pen)" strokeWidth="2.5" />
        <circle
          cx="200"
          cy="70"
          r="5"
          fill="var(--paper)"
          stroke="var(--pen)"
          strokeWidth="2"
        />
        <circle
          cx="200"
          cy="150"
          r="5"
          fill="var(--paper)"
          stroke="var(--pen)"
          strokeWidth="2"
        />
      </svg>

      <h1 className="text-2xl italic text-ink">This limit does not exist.</h1>
      <p className="mt-3 text-graphite">
        Error 404: the page you were looking for isn’t here.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-sm bg-ink px-6 py-2.5 text-paper transition-opacity hover:opacity-85"
      >
        Back to the start
      </Link>
    </main>
  );
}
