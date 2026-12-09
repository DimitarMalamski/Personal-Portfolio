import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BuildDiagram from "@/features/project-page/BuildDiagram";
import Footer from "@/components/Footer";
import InkShot from "@/features/project-page/InkShot";
import MarginNote from "@/components/MarginNote";
import { NotebookColumn } from "@/components/Paper";
import { plainText } from "@/components/Marked";
import ProjectCover from "@/features/project-page/ProjectCover";
import ProjectFigure from "@/features/project-page/ProjectFigures";
import { CameFrom, LeadsTo, ProjectLinks } from "@/components/Proof";
import ProofChart from "@/features/project-page/ProofChart";
import ProofSteps, { type ProofStep } from "@/features/project-page/ProofSteps";
import { builds, type Build, type Diagram } from "@/data/builds";
import { axioms, fontysSemesters, otherWork } from "@/data/profile";
import { plateOrder, type NumberedProject } from "@/data/projects";

/*
 * A project's own page (spec 0005): a cover (the project's rose drawing
 * itself, then its label, title and theorem), the rest of the title block,
 * then the proof as numbered steps, each with its evidence (screenshots,
 * how it is built, charts and figures; see `step` in builds.ts) one click
 * away, then its links and the previous and next project in plate order.
 * The plates in §2 on the home page link here.
 */

const projects = plateOrder;

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((t) => t.slug === slug);
  if (!p) return {};
  return {
    title: `${p.kind} ${p.number}: ${p.title}`,
    description: plainText(p.summary),
  };
}

/** Where the project came from: "Fontys, semester 3 (Full-Stack)". */
function origin(p: NumberedProject) {
  const semester = fontysSemesters.find((s) => s.projects.includes(p.slug));
  if (semester) return `Fontys, semester ${semester.number} (${semester.name})`;
  const other = otherWork.find((o) => o.projects.includes(p.slug));
  if (other) return other.name;
  return axioms.find((a) => p.uses.includes(a.id))?.label ?? "";
}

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

/**
 * Each proof step's evidence, in reading order: within a step the
 * screenshots, the diagram, the pipeline, the chart, then any figure of
 * its own. Figures are numbered in that order, closed steps included.
 */
function evidence(p: NumberedProject, build: Build): ProofStep[] {
  const [lead, ...gallery] = build.shots ?? [];
  const steps = p.proof.length;
  const check = (what: string, step: number | undefined) => {
    if (step === undefined || step < 1 || step > steps) {
      throw new Error(
        `${p.slug}: the ${what} needs a proof step from 1 to ${steps}`,
      );
    }
    return step;
  };
  const shotsStep = lead ? check("screenshots", build.shotsStep) : 0;
  const diagramStep = build.diagram ? check("diagram", build.diagram.step) : 0;
  const pipelineStep = build.pipeline
    ? check("pipeline", build.pipeline.step)
    : 0;
  const chartStep = p.chart ? check("chart", p.chart.step) : 0;
  const extraStep = build.extra ? check("extra figure", build.extra.step) : 0;

  let n = 0;
  return p.proof.map((text, i) => {
    const step = i + 1;
    const figures: React.ReactNode[] = [];

    if (lead && shotsStep === step) {
      const leadNumber = ++n;
      figures.push(
        <figure
          key="lead"
          id={`figure-${leadNumber}`}
          className={`scroll-mt-20 ${lead.height / lead.width > 0.6 ? "max-w-[48rem]" : "max-w-[75rem]"}`}
        >
          <InkShot
            shot={lead}
            alt={`Screenshot of ${lead.page} in ${p.title}`}
            sizes={shotSizes}
            tag
          />
          <figcaption className={captionClass}>
            <FigureLabel n={leadNumber} /> {build.leadCaption}
          </figcaption>
        </figure>,
      );
      if (gallery.length > 0) {
        const galleryNumber = ++n;
        figures.push(
          <figure
            key="gallery"
            id={`figure-${galleryNumber}`}
            className="max-w-[75rem] scroll-mt-20"
          >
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
              <FigureLabel n={galleryNumber} /> {build.galleryCaption}{" "}
              <span className="text-graphite">Point at one for colour.</span>
            </figcaption>
          </figure>,
        );
      }
    }

    if (build.diagram && diagramStep === step) {
      figures.push(
        <DiagramFigure
          key="diagram"
          diagram={build.diagram}
          n={++n}
          title={p.title}
        />,
      );
    }

    if (build.pipeline && pipelineStep === step) {
      figures.push(
        <DiagramFigure
          key="pipeline"
          diagram={build.pipeline}
          n={++n}
          title={p.title}
          pipeline
        />,
      );
    }

    if (p.chart && chartStep === step) {
      const chartNumber = ++n;
      figures.push(
        <div
          key="chart"
          id={`figure-${chartNumber}`}
          className="max-w-[38rem] scroll-mt-20 [&>figure]:my-0"
        >
          <ProofChart chart={p.chart} number={String(chartNumber)} />
        </div>,
      );
    }

    if (build.extra && extraStep === step) {
      const extraNumber = ++n;
      figures.push(
        <div key="extra" id={`figure-${extraNumber}`} className="scroll-mt-20">
          <ProjectFigure kind={build.extra.kind} number={extraNumber} />
        </div>,
      );
    }

    return { text, evidence: figures.length ? figures : undefined };
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((t) => t.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const build = builds[p.slug] ?? {};

  // The origin, unless the category already names it.
  const from = origin(p);
  const meta = [
    p.category,
    from && !p.category.includes(from.split(",")[0]) ? from : "",
    p.period,
    p.stack,
  ].filter(Boolean);

  return (
    <>
      <main id="main" tabIndex={-1} className="px-6 outline-none">
        <article aria-labelledby="proof-title">
          <NotebookColumn className="pb-16 sm:pb-24">
            <ProjectCover
              slug={p.slug}
              label={`${p.kind} ${p.number}`}
              title={p.title}
              theorem={p.theorem}
              titleId="proof-title"
            />

            {/* The rest of the title block; the cover already names it. */}
            <div className="relative mt-8 max-w-[56rem]">
              <p
                aria-hidden
                className="absolute right-full top-0 mr-12 hidden w-[6.5rem] text-right text-[0.9375rem] text-graphite lg:block"
              >
                {p.kind} {p.number}
              </p>
              <p className="text-[0.9375rem] text-graphite">
                {meta.join(". ")}.
              </p>
              <CameFrom uses={p.uses} />
              <LeadsTo slug={p.slug} />
            </div>

            <div className="mt-12">
              <ProofSteps steps={evidence(p, build)} tech={p.tech} />
            </div>

            <div className="mt-12 max-w-[38rem]">
              <ProjectLinks project={p} />
            </div>
            <nav
              aria-label="Other projects"
              className="mt-8 flex flex-col gap-4 border-t border-rule pt-6 text-[0.9375rem] sm:flex-row sm:justify-between"
            >
              {prev ? (
                <Link href={`/proofs/${prev.slug}`} className="group">
                  <span className="block text-graphite">
                    ← Previous project
                  </span>
                  <span className="underline decoration-rule underline-offset-4 group-hover:decoration-ink">
                    {prev.kind} {prev.number}, {prev.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  href={`/proofs/${next.slug}`}
                  className="group sm:text-right"
                >
                  <span className="block text-graphite">Next project →</span>
                  <span className="underline decoration-rule underline-offset-4 group-hover:decoration-ink">
                    {next.kind} {next.number}, {next.title}
                  </span>
                </Link>
              )}
            </nav>
          </NotebookColumn>
        </article>
      </main>
      <Footer />
    </>
  );
}
