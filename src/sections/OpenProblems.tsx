import MarginDoodle from "@/components/MarginDoodle";
import MarginNote from "@/components/MarginNote";
import { PaperSection, Statement } from "@/components/Paper";
import { numberedOpenProblems } from "@/data/profile";

/*
 * §3, written like a list of unsolved problems: a numbered statement, then
 * a one-line status. A problem is upright (definition style, as in LaTeX);
 * a conjecture is set in italics, like a theorem.
 */
export default function OpenProblems() {
  return (
    <PaperSection id="open-problems" number={3} title="Open problems">
      {numberedOpenProblems.map((p) => {
        const conjecture = p.kind === "Conjecture";
        return (
          <div key={p.id} className="open-problem">
            <Statement
              kind={p.kind}
              number={p.number}
              name={p.name}
              italic={conjecture}
            >
              {conjecture && <MarginNote>the plan!</MarginNote>}
              {p.statement}
            </Statement>
            <p className="relative mt-1 max-w-[66ch] text-[0.9375rem] text-graphite">
              {conjecture && <MarginDoodle kind="curve" className="top-6" />}
              <span className="smallcaps">Status</span> {p.status}
            </p>
          </div>
        );
      })}
    </PaperSection>
  );
}
