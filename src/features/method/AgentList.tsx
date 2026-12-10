import type { Card } from "@/features/method/cards";
import { CardIcon, Details } from "@/features/method/AgentDetails";
import { modelName } from "@/features/method/flow";

/*
 * Figure A.1 as a list, in the flow's order (spec 0009): the cards stacked
 * top to bottom, joined by a pen line, each with its details to open. It
 * is the figure below xl (where the canvas would make its text too small),
 * for screen readers everywhere, and on every screen without JavaScript.
 */
export default function AgentList({ cards }: { cards: Card[] }) {
  return (
    <ol className="agent-list" aria-label="The flow, step by step">
      {cards.map((c) => (
        <li
          key={c.id}
          className={`agent-step agent-step-${c.kind} ${c.optional ? "is-optional" : ""}`}
        >
          <details>
            <summary>
              <span className="agent-card-icon">
                <CardIcon id={c.id} />
              </span>
              <span className="agent-step-text">
                <span className="agent-card-title">
                  {c.title}
                  {c.optional && (
                    <span className="agent-step-tag"> (optional)</span>
                  )}
                </span>
                <span className="agent-step-line">{c.line}</span>
              </span>
              {c.model && (
                <span className="agent-card-model">{modelName(c.model)}</span>
              )}
              {c.gate && (
                <span className="agent-gate-tag hand-note">gate {c.gate}</span>
              )}
            </summary>
            <div className="agent-step-details">
              <p className="agent-details-role">{c.role}</p>
              <Details card={c} />
            </div>
          </details>
          {c.id === "facts" && (
            <p className="agent-step-loop hand-note">
              changes needed? back to the builder (max 2 rounds)
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
