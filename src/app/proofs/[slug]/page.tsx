import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { NotebookColumn } from "@/components/Paper";
import { plainText } from "@/components/Marked";
import ProjectCover from "@/features/project-page/ProjectCover";
import { CameFrom, LeadsTo, ProjectLinks } from "@/components/Proof";
import ProofSteps from "@/features/project-page/ProofSteps";
import { stepsWithEvidence } from "@/features/project-page/StepFigures";
import { metaLine } from "@/features/project-page/figurePlan";
import { builds } from "@/data/builds";
import { plateOrder } from "@/data/projects";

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

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((t) => t.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const build = builds[p.slug] ?? {};

  const meta = metaLine(p);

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
              <ProofSteps steps={stepsWithEvidence(p, build)} tech={p.tech} />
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
