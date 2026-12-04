import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { NotebookColumn } from "@/components/Paper";
import { plainText } from "@/components/Marked";
import { CameFrom, LeadsTo, ProofBody } from "@/components/Proof";
import { numberedProjects } from "@/data/projects";

/*
 * The appendix: one page per theorem with its full proof. §2 on the home
 * page states each theorem and links here. Lemmas stay in §2.
 */

const theorems = numberedProjects.filter((p) => p.kind === "Theorem");

export const dynamicParams = false;

export function generateStaticParams() {
  return theorems.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = theorems.find((t) => t.slug === slug);
  if (!p) return {};
  return {
    title: `Theorem ${p.number}: ${p.title}`,
    description: plainText(p.summary),
  };
}

export default async function ProofPage({ params }: Props) {
  const { slug } = await params;
  const index = theorems.findIndex((t) => t.slug === slug);
  if (index < 0) notFound();
  const p = theorems[index];
  const prev = theorems[index - 1];
  const next = theorems[index + 1];

  return (
    <>
      <main id="main" tabIndex={-1} className="px-6 outline-none">
        <article aria-labelledby="proof-title">
          <NotebookColumn className="pb-16 pt-28 sm:pb-24">
            <p className="text-[0.9375rem] text-graphite">
              Appendix to{" "}
              <Link
                href="/#projects"
                className="underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-ink"
              >
                §2 Theorems
              </Link>
            </p>

            <h1
              id="proof-title"
              className="relative mt-6 text-[1.875rem] leading-tight sm:text-[2.875rem]"
            >
              {/* On wide screens the theorem number hangs in the margin. */}
              <span className="block text-[1.1875rem] text-graphite lg:absolute lg:right-full lg:top-3 lg:mr-14 lg:w-40 lg:text-right">
                Theorem {p.number}
              </span>
              {p.title}
            </h1>
            <p className="mt-4 max-w-[38rem] text-[1.375rem] italic leading-snug">
              {p.theorem}
            </p>

            <div className="mt-4 max-w-[38rem]">
              <p className="text-[0.9375rem] text-graphite">
                {p.category}, {p.period}.
              </p>
              <CameFrom uses={p.uses} />
              <LeadsTo slug={p.slug} />
            </div>

            <div className="mt-6 max-w-[38rem]">
              <ProofBody project={p} />
            </div>

            <nav
              aria-label="Other proofs"
              className="mt-12 flex max-w-[38rem] flex-col gap-3 border-t border-rule pt-6 text-[0.9375rem] sm:flex-row sm:justify-between"
            >
              {prev ? (
                <Link href={`/proofs/${prev.slug}`} className="group">
                  <span className="block text-graphite">Previous</span>
                  <span className="underline decoration-rule underline-offset-4 group-hover:decoration-ink">
                    Theorem {prev.number}, {prev.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link href={`/proofs/${next.slug}`} className="group sm:text-right">
                  <span className="block text-graphite">Next</span>
                  <span className="underline decoration-rule underline-offset-4 group-hover:decoration-ink">
                    Theorem {next.number}, {next.title}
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
