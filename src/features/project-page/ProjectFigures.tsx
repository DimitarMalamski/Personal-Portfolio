import type { Build } from "@/data/builds";

/*
 * The figures a single project page adds after its diagram, where the
 * facts support one (docs/FACTS.md): CareerPath's tests, the Dropout
 * Predictor's three numbers.
 */

function Caption({
  number,
  children,
}: {
  number: number;
  children: React.ReactNode;
}) {
  return (
    <figcaption className="mt-3 max-w-[38rem] text-[0.9375rem]">
      <span className="font-bold">Figure {number}.</span> {children}
    </figcaption>
  );
}

/** Unit, integration and end-to-end tests as the usual pyramid. */
function TestPyramid({ number }: { number: number }) {
  const layers = [
    {
      d: "M260 4 L335 70 L185 70 Z",
      label: "end-to-end",
      tool: "Playwright",
      y: 58,
      tx: 352,
    },
    {
      d: "M173 76 L347 76 L420 140 L100 140 Z",
      label: "integration",
      tool: "Testcontainers",
      y: 115,
      tx: 420,
    },
    {
      d: "M93 146 L427 146 L500 210 L20 210 Z",
      label: "unit",
      tool: "",
      y: 185,
      tx: 0,
    },
  ];
  return (
    <figure>
      <svg
        viewBox="0 0 640 220"
        role="img"
        aria-label="Tests at three levels: unit tests, integration tests with Testcontainers and end-to-end tests with Playwright."
        data-ink
        className="ink-draw block h-auto w-full max-w-[40rem]"
      >
        {layers.map((l) => (
          <g key={l.label}>
            <path
              d={l.d}
              pathLength={1}
              fill="none"
              stroke="var(--pen)"
              strokeWidth={1.6}
              strokeLinejoin="round"
            />
            <text
              x={260}
              y={l.y}
              textAnchor="middle"
              fontSize={17}
              fill="var(--ink)"
            >
              {l.label}
            </text>
            {l.tool && (
              <text x={l.tx} y={l.y - 6} fontSize={15} fill="var(--graphite)">
                {l.tool}
              </text>
            )}
          </g>
        ))}
      </svg>
      <Caption number={number}>
        Over 80% test coverage across unit, integration and end-to-end tests.
        GitLab CI runs the unit and integration tests with SonarQube and Trivy;
        the end-to-end tests run outside it.
      </Caption>
    </figure>
  );
}

/** The Dropout Predictor's results as three large numbers. */
function DropoutNumbers({ number }: { number: number }) {
  const figures = [
    { value: "89.7%", label: "accuracy without sensitive features" },
    { value: "0.86", label: "F1 score" },
    { value: "91%", label: "of at-risk students caught at a 0.3 threshold" },
  ];
  return (
    <figure>
      <dl className="grid max-w-[56rem] gap-6 sm:grid-cols-3">
        {figures.map((f) => (
          <div key={f.value} className="border-t border-rule pt-3">
            <dt className="sr-only">{f.label}</dt>
            <dd className="tabular text-[2.875rem] leading-none text-pen sm:text-[3.75rem]">
              {f.value}
            </dd>
            <dd aria-hidden className="mt-2 text-[0.9375rem] text-graphite">
              {f.label}
            </dd>
          </div>
        ))}
      </dl>
      <Caption number={number}>The model’s results.</Caption>
    </figure>
  );
}

export default function ProjectFigure({
  kind,
  number,
}: {
  kind: NonNullable<Build["extra"]>["kind"];
  number: number;
}) {
  return kind === "test-pyramid" ? (
    <TestPyramid number={number} />
  ) : (
    <DropoutNumbers number={number} />
  );
}
