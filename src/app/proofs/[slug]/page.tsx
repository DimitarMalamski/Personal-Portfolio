import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BuildDiagram from "@/components/BuildDiagram";
import Footer from "@/components/Footer";
import InkShot from "@/components/InkShot";
import MarginNote from "@/components/MarginNote";
import { NotebookColumn } from "@/components/Paper";
import { plainText } from "@/components/Marked";
import ProjectFigure from "@/components/ProjectFigures";
import { CameFrom, LeadsTo, ProjectLinks, ProofBody } from "@/components/Proof";
import { rosePath } from "@/components/RoseCurve";
import { builds } from "@/data/builds";
import { axioms, fontysSemesters, otherWork } from "@/data/profile";
import { plateOrder, type NumberedProject } from "@/data/projects";

/*
 * A project's own page (spec 0004): the title block, a lead screenshot in
 * pen ink (or the project's rose), the proof, how it is built
 * (BuildDiagram), any figure of its own, the other screenshots, then its
 * links and the previous and next project in plate order. The plates in
 * §2 on the home page link here.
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

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((t) => t.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const build = builds[p.slug] ?? {};
  const [lead, ...gallery] = build.shots ?? [];

  // Figures are numbered in reading order.
  let n = 0;
  const leadNumber = lead ? ++n : 0;
  const chartNumber = p.chart ? ++n : 0;
  const diagramNumber = build.diagram ? ++n : 0;
  const extraNumber = build.extra ? ++n : 0;
  const galleryNumber = gallery.length ? ++n : 0;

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
          <NotebookColumn className="pb-16 pt-24 sm:pb-24">
            <Link
              href="/#projects"
              className="text-[0.9375rem] text-pen underline decoration-pen/40 underline-offset-4 hover:decoration-pen"
            >
              ← All projects
            </Link>

            <header className="mt-8 max-w-[56rem]">
              <h1
                id="proof-title"
                className="relative text-[2.875rem] leading-tight lg:text-[3.75rem]"
              >
                {/* On wide screens the statement label hangs in the margin. */}
                <span className="block text-[1.1875rem] text-graphite lg:absolute lg:right-full lg:top-5 lg:mr-12 lg:w-[6.5rem] lg:text-right">
                  {p.kind} {p.number}
                </span>
                {p.title}
              </h1>
              <p className="mt-3 max-w-[38rem] text-[1.4375rem] italic leading-snug text-graphite">
                {p.theorem}
              </p>
              <p className="mt-4 text-[0.9375rem] text-graphite">
                {meta.join(" · ")}
              </p>
              <CameFrom uses={p.uses} />
              <LeadsTo slug={p.slug} />
            </header>

            {lead ? (
              <figure
                className={`mt-10 ${lead.height / lead.width > 0.6 ? "max-w-[48rem]" : "max-w-[75rem]"}`}
              >
                <InkShot
                  shot={lead}
                  alt={`Screenshot of ${lead.page} in ${p.title}`}
                  sizes={shotSizes}
                  tag
                  priority
                />
                <figcaption className="mt-3 max-w-[38rem] text-[0.9375rem]">
                  <span className="font-bold">Figure {leadNumber}.</span>{" "}
                  {build.leadCaption}
                </figcaption>
              </figure>
            ) : (
              <svg
                viewBox="0 0 200 200"
                aria-hidden
                data-ink
                className="ink-draw mt-8 block h-56 w-56 sm:h-72 sm:w-72"
              >
                <path
                  d={rosePath(p.slug, 100, 100, 94)}
                  pathLength={1}
                  fill="none"
                  stroke="var(--pen)"
                  strokeWidth={1.2}
                  strokeLinejoin="round"
                />
              </svg>
            )}

            <div className="relative mt-10 max-w-[38rem]">
              <ProofBody
                project={p}
                chartNumber={String(chartNumber)}
                links={false}
              />
              {build.diagram && (
                <MarginNote arrow="down-left" className="bottom-0">
                  <span className="block whitespace-nowrap">point at a part</span>
                  <span className="block whitespace-nowrap">
                    to see what it talks to
                  </span>
                </MarginNote>
              )}
            </div>

            {build.diagram && (
              <figure className="mt-12 max-w-[75rem]">
                <BuildDiagram diagram={build.diagram} title={p.title} />
                <figcaption className="mt-3 max-w-[38rem] text-[0.9375rem]">
                  <span className="font-bold">Figure {diagramNumber}.</span> How
                  it is built. {build.diagram.caption}{" "}
                  <span className="text-graphite">
                    Point at or tap a part to light up what it connects to.
                    <span className="lg:hidden"> On a small screen it scrolls sideways.</span>
                  </span>
                </figcaption>
              </figure>
            )}

            {build.extra && (
              <div className="mt-12">
                <ProjectFigure kind={build.extra.kind} number={extraNumber} />
              </div>
            )}

            {gallery.length > 0 && (
              <figure className="mt-12 max-w-[75rem]">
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
                <figcaption className="mt-3 max-w-[38rem] text-[0.9375rem]">
                  <span className="font-bold">Figure {galleryNumber}.</span>{" "}
                  {build.galleryCaption}{" "}
                  <span className="text-graphite">Point at one for colour.</span>
                </figcaption>
              </figure>
            )}

            <div className="mt-12 max-w-[38rem]">
              <ProjectLinks project={p} />
            </div>

            <nav
              aria-label="Other projects"
              className="mt-8 flex max-w-[56rem] flex-col gap-4 border-t border-rule pt-6 text-[0.9375rem] sm:flex-row sm:justify-between"
            >
              {prev ? (
                <Link href={`/proofs/${prev.slug}`} className="group">
                  <span className="block text-graphite">← Previous project</span>
                  <span className="underline decoration-rule underline-offset-4 group-hover:decoration-ink">
                    {prev.kind} {prev.number}, {prev.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link href={`/proofs/${next.slug}`} className="group sm:text-right">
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
