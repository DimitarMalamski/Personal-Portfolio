import GoldenSpiral, {
  GoldenSpiralNote,
} from "@/features/open-problems/GoldenSpiral";
import type { SpiralSquare } from "@/features/open-problems/spiral";
import MarginDoodle from "@/components/MarginDoodle";
import MarginNote from "@/components/MarginNote";
import { PaperSection, Statement } from "@/components/Paper";
import { fontysTerms, numberedOpenProblems } from "@/data/profile";
import { decimalYear, termState } from "@/lib/dates";
import { projects } from "@/data/projects";

/*
 * §3, written like a list of unsolved problems: a numbered statement, then
 * a one-line status. A problem is upright (definition style, as in LaTeX);
 * a conjecture is set in italics, like a theorem. Beside them (below them
 * on smaller screens), Figure 2: the semesters on a golden spiral; under
 * the statements, a short note on what the curve is.
 *
 * Which semester is done or current is worked out here, on the server,
 * when the page is built, so the figure never flashes.
 */
export default function OpenProblems() {
  const today = decimalYear(new Date());
  const title = (slug: string) =>
    projects.find((p) => p.slug === slug)?.title ?? slug;
  const squares: SpiralSquare[] = fontysTerms.map((t) => ({
    number: t.number,
    name: t.name,
    dates: t.dates,
    projects: t.projects.map(title),
    state: termState(t, today),
  }));
  const [graduation, masters] = numberedOpenProblems;

  return (
    <PaperSection id="open-problems" number={3} title="Open problems" wide>
      <div className="grid gap-y-12 lg:grid-cols-[minmax(22rem,32rem)_minmax(20rem,1fr)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-12 xl:gap-x-16">
        <div className="space-y-7">
          {numberedOpenProblems.map((p) => {
            const conjecture = p.kind === "Conjecture";
            return (
              <div key={p.id} className="open-problem relative">
                <Statement
                  kind={p.kind}
                  number={p.number}
                  name={p.name}
                  italic={conjecture}
                >
                  {p.statement}
                </Statement>
                <p className="relative mt-1 max-w-[66ch] text-small text-graphite">
                  {conjecture && (
                    <MarginDoodle kind="curve" className="top-6" />
                  )}
                  <span className="smallcaps">Status</span> {p.status}
                </p>
                {conjecture && (
                  // Scribbled under the conjecture, pointing up at it: the
                  // figure takes the margin to its right.
                  <span className="hidden xl:contents">
                    <MarginNote
                      arrow="up-left"
                      free
                      style={{ left: "12rem", top: "calc(100% + 0.25rem)" }}
                    >
                      the plan!
                    </MarginNote>
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="max-w-[36rem] lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <GoldenSpiral
            squares={squares}
            number="2"
            end="Bachelor of ICT"
            endNote={`${graduation.kind} ${graduation.number}, June 2028`}
            next={`${masters.kind} ${masters.number}, a master’s?`}
          />
        </div>

        {/* In the middle of the space under the statements on wide screens
            (beside the figure); under the figure on smaller ones. */}
        <GoldenSpiralNote className="lg:col-start-1 lg:row-start-2 lg:self-center" />
      </div>
    </PaperSection>
  );
}
