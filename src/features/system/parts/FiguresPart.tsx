import BuildDiagram from "@/features/project-page/BuildDiagram";
import GoldenSpiral from "@/features/open-problems/GoldenSpiral";
import InkShot from "@/features/project-page/InkShot";
import PathGraph from "@/features/hero/PathGraph";
import PlateStrip from "@/features/theorems/PlateStrip";
import ProjectCover from "@/features/project-page/ProjectCover";
import ProofChart from "@/features/project-page/ProofChart";
import ProofSteps from "@/features/project-page/ProofSteps";
import { rosePath } from "@/components/RoseCurve";
import { projects } from "@/data/projects";
import { SPIRAL, PATH, EXAMPLE_BUILD, PLATES } from "../examples";
import Part from "../Part";

/** N.6. Figures. */
export default function FiguresPart() {
  const runway = projects.find((p) => p.chart);

  return (
    <Part id="figures" number="N.6" title="Figures">
      <p>
        Each project has a fingerprint: a rose curve picked from its name, so it
        always gets the same flower and no two projects share one.
      </p>
      <figure>
        {/* Four per row from tablets up, so the rows come out even. */}
        <div className="flex flex-wrap gap-6 sm:grid sm:w-fit sm:grid-cols-4">
          {projects.map((p) => (
            <div key={p.slug} className="flex flex-col items-center gap-2">
              <svg
                width={72}
                height={72}
                viewBox="0 0 72 72"
                aria-hidden
                className="graph-paper"
              >
                <path
                  d={rosePath(p.slug, 36, 36, 28)}
                  fill="none"
                  stroke="var(--pen)"
                  strokeWidth={1.2}
                />
              </svg>
              <span className="text-[0.8125rem] text-graphite">{p.short}</span>
            </div>
          ))}
        </div>
        <figcaption className="mt-3 text-[0.9375rem] text-graphite">
          Figure N.1. Project fingerprints on squared paper.
        </figcaption>
      </figure>
      <p>
        A proof chart draws the dashed reference series against the solid main
        series, with the takeaway in its caption.
      </p>
      {runway?.chart && <ProofChart chart={runway.chart} number="N.2" />}
      <p>
        The plate strip shows every result as a large plate with its
        fingerprint, newest first, in a row that runs from window edge to window
        edge. The ruler above maps the whole row; its red window and the counter
        follow the scroll. The wheel, a drag, a swipe, the arrow keys and the
        buttons all move it, and each plate links to its project page (here, to
        the statement below).
      </p>
      <PlateStrip projects={PLATES} number="N.3" linkPrefix="#theorem-" />
      <p id="theorem-example-plate">
        <i>Theorem N.10 (an older result).</i> The third plate links here.
      </p>
      <p>
        A project page draws how the project is built. The project&rsquo;s own
        parts are in pen, a team&rsquo;s in pencil, and anything outside the
        project is dashed. Point at or focus a part to light it and what it
        connects to.
      </p>
      <figure>
        <BuildDiagram diagram={EXAMPLE_BUILD} title="an example" />
        <figcaption className="mt-3 text-[0.9375rem]">
          <span className="font-bold">Figure N.4.</span> How it is built
          (BuildDiagram).
        </figcaption>
      </figure>
      <p>
        Its screenshots are drawn in pen ink, like a plate&rsquo;s, and show
        their real colours on hover, focus or a tap.
      </p>
      <figure className="max-w-[32rem]">
        <InkShot
          shot={{
            src: "/plates/eventflow.webp",
            page: "a project",
            width: 960,
            height: 720,
          }}
          alt="Screenshot of a project page"
          sizes="32rem"
          tag
        />
        <figcaption className="mt-3 text-[0.9375rem]">
          <span className="font-bold">Figure N.5.</span> A screenshot in ink
          (InkShot).
        </figcaption>
      </figure>
      <p>
        A project page opens with a cover, like the first page of a chapter: its
        rose draws itself, then its label, title and theorem fade in. On the
        real page it is about one window tall and the title is the page&rsquo;s
        only h1.
      </p>
      <ProjectCover
        slug="example-theorem"
        label="Theorem N.9"
        title="A main result"
        theorem="The one-line lesson it proved."
        titleId="cover-example-title"
        backHref="#figures"
        next="#proof-example"
        example
      />
      <p>
        Its proof follows as numbered steps. A step with evidence opens and
        closes, and its circle fills with pen while open; the first one is open
        at load.
      </p>
      <ProofSteps
        id="proof-example"
        note={false}
        tech={["a tool", "another tool"]}
        steps={[
          {
            text: "A first step, with its ==key result== marked.",
            evidence: (
              <figure>
                <BuildDiagram diagram={EXAMPLE_BUILD} title="an example" />
                <figcaption className="mt-3 text-[0.9375rem]">
                  <span className="font-bold">Figure N.6.</span> The evidence
                  for step 1.
                </figcaption>
              </figure>
            ),
          },
          { text: "A step without evidence: plain text, no toggle." },
          {
            text: "A step whose evidence starts closed.",
            evidence: (
              <figure className="max-w-[32rem]">
                <InkShot
                  shot={{
                    src: "/plates/runway.webp",
                    page: "a project",
                    width: 960,
                    height: 720,
                    dark: true,
                  }}
                  alt="Screenshot of another project page"
                  sizes="32rem"
                />
                <figcaption className="mt-3 text-[0.9375rem]">
                  <span className="font-bold">Figure N.7.</span> The evidence
                  for step 3.
                </figcaption>
              </figure>
            ),
          },
        ]}
      />
      <p>
        The open problems sit beside a golden spiral: one Fibonacci square per
        semester, smallest first, tinted when done, striped for now and empty
        when still to come. A red dot marks now, and a dashed red turn past the
        end is what might come next. Point at or focus a square to see its
        semester.
      </p>
      <div className="max-w-[36rem]">
        <GoldenSpiral
          squares={SPIRAL}
          number="N.8"
          end="The goal"
          endNote="Problem N.1, a date"
          next="Conjecture N.2, next?"
          label="Example squares on a golden spiral"
        />
      </div>
      <p id="path-graph-example">
        A path over time: a curve that rises over the years, a dot and two lines
        for each event, solid up to now and dashed after it. On the home page it
        is pinned and draws itself as you scroll; on phones the dots get numbers
        and the events a list.
      </p>
      <PathGraph
        className="lg:w-[48rem]"
        id="path-graph-n"
        events={PATH}
        from={2001}
        to={2008}
        now={2006.5}
        number="N.9"
        title="Figure N.9: an example path over time"
        caption="An example path. Solid = done, dashed = still to come."
        sizes={["sm", "md"]}
      />
    </Part>
  );
}
