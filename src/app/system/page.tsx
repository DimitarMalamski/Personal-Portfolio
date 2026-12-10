import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { NotebookColumn } from "@/components/Paper";
import { link } from "@/features/system/Part";
import ColourPart from "@/features/system/parts/ColourPart";
import TypePart from "@/features/system/parts/TypePart";
import StatementsPart from "@/features/system/parts/StatementsPart";
import HandMarksPart from "@/features/system/parts/HandMarksPart";
import MarginPart from "@/features/system/parts/MarginPart";
import FiguresPart from "@/features/system/parts/FiguresPart";
import PaperObjectsPart from "@/features/system/parts/PaperObjectsPart";
import ReferencesPart from "@/features/system/parts/ReferencesPart";
import MotionAndAccessPart from "@/features/system/parts/MotionAndAccessPart";

/*
 * The living style guide: every token and building block of the design
 * system, rendered with the real components. The rules themselves are in
 * docs/DESIGN_SYSTEM.md; this page shows them. Example text is neutral on
 * purpose: no facts appear here that aren't elsewhere on the site.
 *
 * Public but not indexed and not linked from the navigation: a small
 * appendix for curious engineers.
 */

export const metadata: Metadata = {
  title: "Notation and conventions",
  description:
    "The design system behind this site: tokens, type and building blocks.",
  robots: { index: false, follow: true },
};

export default function SystemPage() {
  return (
    <>
      <main id="main" tabIndex={-1} className="px-6 outline-none @container">
        <article aria-labelledby="system-title">
          <NotebookColumn className="pb-16 pt-28 sm:pb-24">
            <p className="text-[0.9375rem] text-graphite">
              Appendix to{" "}
              <Link href="/" className={link}>
                the main paper
              </Link>
            </p>
            <h1
              id="system-title"
              className="mt-6 text-[1.875rem] leading-tight sm:text-[2.875rem]"
            >
              Appendix N. Notation and conventions
            </h1>
            <p className="mt-6 max-w-[38rem]">
              The design system behind this site, shown with the real
              components. The written rules live in{" "}
              <a
                href="https://github.com/DimitarMalamski/Personal-Portfolio/blob/main/docs/DESIGN_SYSTEM.md"
                className={link}
              >
                the design system document
              </a>
              ; how the site is made, by AI agents, is in{" "}
              <Link href="/how-its-made" className={link}>
                Appendix A
              </Link>
              .
            </p>

            <ColourPart />

            <TypePart />

            <StatementsPart />

            <HandMarksPart />

            <MarginPart />

            <FiguresPart />

            <PaperObjectsPart />

            <ReferencesPart />

            <MotionAndAccessPart />
          </NotebookColumn>
        </article>
      </main>
      <Footer />
    </>
  );
}
