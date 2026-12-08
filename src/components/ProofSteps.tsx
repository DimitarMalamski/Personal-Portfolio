import Marked from "@/components/Marked";
import MarginNote from "@/components/MarginNote";
import { Qed } from "@/components/Paper";
import ProofStepsControl from "@/components/ProofStepsControl";
import { listInWords } from "@/components/Proof";

/*
 * A proof as numbered steps (spec 0005). A pen hairline joins the steps'
 * numbered circles. A step with evidence is a native <details>, so it
 * opens and closes without JavaScript, with the keyboard, and by
 * find-in-page; its summary is the step's text and a "show the evidence"
 * toggle. The first step with evidence is open at load. After the steps:
 * "Built with …", the ∎ and, when more than one step has evidence, an
 * "open all steps" control (JavaScript only).
 */

export type ProofStep = {
  /** The proof line, with hand marks (see Marked). */
  text: string;
  /** Its figures, shown when the step is open. */
  evidence?: React.ReactNode;
};

export default function ProofSteps({
  steps,
  tech = [],
  id = "proof",
  note = true,
}: {
  steps: ProofStep[];
  /** "Built with …" after the last step. */
  tech?: string[];
  id?: string;
  /** The hand note "click a step / to see its evidence" on wide screens. */
  note?: boolean;
}) {
  const first = steps.findIndex((s) => s.evidence);
  const withEvidence = steps.filter((s) => s.evidence).length;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-label`}
      className="proof relative scroll-mt-20"
    >
      {/* "Proof." hangs in the margin on wide screens, like a label. */}
      <h2
        id={`${id}-label`}
        className="mb-4 text-[1.1875rem] italic lg:absolute lg:right-full lg:top-0.5 lg:mb-0 lg:mr-12 lg:w-[6.5rem] lg:text-right lg:text-[0.9375rem]"
      >
        Proof.
      </h2>

      <ol className="proof-steps" data-steps>
        {steps.map((s, i) => {
          const head = (
            <>
              <span className="sr-only">Step {i + 1}: </span>
              <span aria-hidden className="step-num">
                {i + 1}
              </span>
              <span className="step-text">
                <Marked text={s.text} />
              </span>
            </>
          );
          return (
            <li key={i} className="proof-step">
              {s.evidence ? (
                <details className="step-details" open={i === first}>
                  <summary className="step-summary step-head">
                    {head}
                    <span className="step-toggle">
                      <span className="when-closed">
                        show the evidence <span aria-hidden>↓</span>
                      </span>
                      <span className="when-open">
                        hide <span aria-hidden>↑</span>
                      </span>
                    </span>
                    {note && i === first && (
                      <MarginNote>
                        <span className="block whitespace-nowrap">
                          click a step
                        </span>
                        <span className="block whitespace-nowrap">
                          to see its evidence
                        </span>
                      </MarginNote>
                    )}
                  </summary>
                  <div className="step-evidence space-y-12">{s.evidence}</div>
                </details>
              ) : (
                <p className="step-head">{head}</p>
              )}
            </li>
          );
        })}
      </ol>

      <div className="steps-end mt-6 max-w-[calc(var(--step-indent)+40rem)] text-[0.9375rem]">
        {tech.length > 0 && (
          <p className="text-graphite">Built with {listInWords(tech)}.</p>
        )}
        <p className="mt-1 flex items-baseline gap-4">
          {withEvidence > 1 && (
            <ProofStepsControl target={id} />
          )}
          <span className="ml-auto text-[1.1875rem]">
            <Qed />
          </span>
        </p>
      </div>
    </section>
  );
}
