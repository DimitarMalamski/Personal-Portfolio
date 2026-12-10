import type { Card } from "@/features/method/cards";
import { modelName } from "@/features/method/flow";

/*
 * What Figure A.1 shows for each card, on the canvas and in the list: its
 * icon, and its details (job, tools, what it may change, model).
 */

const ICONS: Record<string, React.ReactNode> = {
  request: <path d="M3 4h10M3 8h7M3 12h5" />,
  scout: (
    <>
      <circle cx="7" cy="7" r="4.2" />
      <path d="M10.2 10.2 14 14" />
    </>
  ),
  director: <path d="M4 2h6l3 3v9H4zM6 8h5M6 11h4" />,
  gate1: <path d="M3 8.5 6.5 12 13 4" />,
  builder: <path d="m6 4-4 4 4 4M10 4l4 4-4 4" />,
  critic: (
    <>
      <path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" />
      <circle cx="8" cy="8" r="2" />
    </>
  ),
  facts: <path d="M3 2.5h10v11H3zM5.5 8l2 2 3-4" />,
  gate2: (
    <>
      <circle cx="4" cy="3.5" r="1.6" />
      <circle cx="4" cy="12.5" r="1.6" />
      <circle cx="12" cy="8" r="1.6" />
      <path d="M4 5v6M4 5c0 3 3 3 6.4 3" />
    </>
  ),
};

export function CardIcon({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[id]}
    </svg>
  );
}

/** A card's details: its job, tools, what it may change and its model. */
export function Details({ card }: { card: Card }) {
  return (
    <dl className="agent-details-list">
      {card.job && (
        <div>
          <dt>Job</dt>
          <dd>{card.job}</dd>
        </div>
      )}
      {card.kind === "agent" && (
        <div>
          <dt>Tools</dt>
          <dd className="agent-chips">
            {card.tools === null ? (
              <span>Every tool the session has</span>
            ) : (
              card.tools?.map((t) => (
                <span key={t} className="agent-chip">
                  {t}
                </span>
              ))
            )}
            {card.without?.map((t) => (
              <s key={t} className="agent-chip is-off">
                <span className="sr-only">not </span>
                {t}
              </s>
            ))}
          </dd>
        </div>
      )}
      {card.canChange && (
        <div>
          <dt>Can change</dt>
          <dd>{card.canChange}</dd>
        </div>
      )}
      {card.model && (
        <div>
          <dt>Model</dt>
          <dd>{modelName(card.model, true)}</dd>
        </div>
      )}
      {card.rows?.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
