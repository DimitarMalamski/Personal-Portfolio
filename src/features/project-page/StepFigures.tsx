import BuildDiagram from "@/features/project-page/BuildDiagram";
import InkShot from "@/features/project-page/InkShot";
import MarginNote from "@/components/MarginNote";
import ProjectFigure from "@/features/project-page/ProjectFigures";
import ProofChart from "@/features/project-page/ProofChart";
import type { ProofStep } from "@/features/project-page/ProofSteps";
import {
  figurePlan,
  type PlannedFigure,
} from "@/features/project-page/figurePlan";
import type { Build, Diagram } from "@/data/builds";
import type { NumberedProject } from "@/data/projects";

/*
 * The evidence under each proof step of a project page (spec 0005): the
 * figures figurePlan puts there, drawn with their captions.
 */

const shotSizes = "(min-width: 1024px) calc(100vw - 16rem), 100vw";

const captionClass = "relative mt-3 max-w-[38rem] text-[0.9375rem]";

/** "Figure n." */
function FigureLabel({ n }: { n: number }) {
  return <span className="font-bold">Figure {n}.</span>;
}

/** On a small screen a diagram scrolls sideways. */
const scrollsSideways = (
  <span className="lg:hidden"> On a small screen it scrolls sideways.</span>
);

/** A build or pipeline diagram with its caption. */
function DiagramFigure({
  diagram,
  n,
  title,
  pipeline = false,
}: {
  diagram: Diagram;
  n: number;
  title: string;
  pipeline?: boolean;
}) {
  return (
    <figure id={`figure-${n}`} className="max-w-[75rem] scroll-mt-20">
      <BuildDiagram
        diagram={diagram}
        title={title}
        label={pipeline ? `${title}’s CI pipeline` : undefined}
      />
      <figcaption className={captionClass}>
        <FigureLabel n={n} />{" "}
        {pipeline ? (
          <>
            {diagram.caption}
            <span className="text-graphite">{scrollsSideways}</span>
          </>
        ) : (
          <>
            How it is built. {diagram.caption}{" "}
            <span className="text-graphite">
              Point at or tap a part to light up what it connects to.
              {scrollsSideways}
            </span>
            <MarginNote arrow="up-left" className="-top-2">
              <span className="block whitespace-nowrap">point at a part</span>
              <span className="block whitespace-nowrap">
                to see what it talks to
              </span>
            </MarginNote>
          </>
        )}
      </figcaption>
    </figure>
  );
}

function Figure({
  f,
  p,
  build,
}: {
  f: PlannedFigure;
  p: NumberedProject;
  build: Build;
}) {
  const [lead, ...gallery] = build.shots ?? [];
  switch (f.kind) {
    case "lead":
      return (
        <figure
          id={`figure-${f.n}`}
          className={`scroll-mt-20 ${lead.height / lead.width > 0.6 ? "max-w-[48rem]" : "max-w-[75rem]"}`}
        >
          <InkShot
            shot={lead}
            alt={`Screenshot of ${lead.page} in ${p.title}`}
            sizes={shotSizes}
            tag
          />
          <figcaption className={captionClass}>
            <FigureLabel n={f.n} /> {build.leadCaption}
          </figcaption>
        </figure>
      );
    case "gallery":
      return (
        <figure id={`figure-${f.n}`} className="max-w-[75rem] scroll-mt-20">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((s) => (
              <InkShot
                key={s.src}
                shot={s}
                alt={`Screenshot of ${s.page} in ${p.title}`}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              />
            ))}
          </div>
          <figcaption className={captionClass}>
            <FigureLabel n={f.n} /> {build.galleryCaption}{" "}
            <span className="text-graphite">Point at one for colour.</span>
          </figcaption>
        </figure>
      );
    case "diagram":
      return <DiagramFigure diagram={build.diagram!} n={f.n} title={p.title} />;
    case "pipeline":
      return (
        <DiagramFigure
          diagram={build.pipeline!}
          n={f.n}
          title={p.title}
          pipeline
        />
      );
    case "chart":
      return (
        <div
          id={`figure-${f.n}`}
          className="max-w-[38rem] scroll-mt-20 [&>figure]:my-0"
        >
          <ProofChart chart={p.chart!} number={String(f.n)} />
        </div>
      );
    case "extra":
      return (
        <div id={`figure-${f.n}`} className="scroll-mt-20">
          <ProjectFigure kind={build.extra!.kind} number={f.n} />
        </div>
      );
  }
}

/** The proof's steps, each with its figures as evidence. */
export function stepsWithEvidence(
  p: NumberedProject,
  build: Build,
): ProofStep[] {
  return figurePlan(p, build).map((figures, i) => ({
    text: p.proof[i],
    evidence: figures.length
      ? figures.map((f) => <Figure key={f.kind} f={f} p={p} build={build} />)
      : undefined,
  }));
}
