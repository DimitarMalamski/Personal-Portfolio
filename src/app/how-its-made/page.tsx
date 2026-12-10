import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { NotebookColumn, Statement } from "@/components/Paper";
import AgentCanvas from "@/features/method/AgentCanvas";
import AgentList from "@/features/method/AgentList";
import { readAgentFiles } from "@/features/method/agentFiles";
import { buildCards } from "@/features/method/cards";
import { link } from "@/features/system/Part";

/*
 * Appendix A. Method (spec 0009): how the site is made, with five AI
 * agents and two approvals, as an interactive figure. Stage 1 of a setup
 * Dimitar plans to grow into a multi-agent architecture for making
 * websites. The figure is built from the agents' own files.
 */

export const metadata: Metadata = {
  title: "How it's made",
  description:
    "How this site is made: five AI agents, each with one job and only the tools it needs, and two approvals by me. Stage 1.",
};

const REPO = "https://github.com/DimitarMalamski/Personal-Portfolio/blob/main";

export default function HowItsMadePage() {
  const cards = buildCards(readAgentFiles());
  return (
    <>
      <main id="main" tabIndex={-1} className="px-6 outline-none">
        <article aria-labelledby="method-title">
          <NotebookColumn className="pb-16 pt-28 sm:pb-24">
            <p className="text-[0.9375rem] text-graphite">
              Appendix to{" "}
              <Link href="/" className={link}>
                the main paper
              </Link>
            </p>
            <h1
              id="method-title"
              className="mt-6 text-[1.875rem] leading-tight sm:text-[2.875rem]"
            >
              Appendix A. Method
            </h1>
            <p className="mt-2 text-[0.9375rem] text-graphite">
              Stage 1, December 2026{" "}
              <span className="hand-note method-stage-note">
                more agents to come
              </span>
            </p>

            <div className="mt-8 max-w-[38rem] space-y-7">
              <p>
                This site&apos;s design is changed with five AI agents, each
                with one job and only the tools it needs. I approve the plan
                before anything is built, and the result before it is merged.
              </p>
              <Statement kind="Remark" number="A.1" name="stage 1">
                This is the first stage. I plan to grow it, stage by stage, into
                a multi-agent architecture that is good at making websites; each
                new stage will be added here.
              </Statement>
            </div>

            <figure className="method-figure mt-12">
              <AgentCanvas cards={cards} />
              <AgentList cards={cards} />
              <figcaption className="mt-4 max-w-[48rem] text-[0.9375rem]">
                <span className="font-bold">Figure A.1.</span> How a design
                change flows. Blue cards are agents, red ones are my approvals;
                the dashed red line is the fix loop. Open a card to see what it
                may do; on wide screens, drag the cards or run an example
                change. The figure is drawn from{" "}
                <a href={`${REPO}/.claude/agents`} className={link}>
                  the agents&apos; own files
                </a>
                , so it shows the setup as it is. More in{" "}
                <a href={`${REPO}/docs/AGENTS.md`} className={link}>
                  the agents document
                </a>
                .
              </figcaption>
            </figure>
          </NotebookColumn>
        </article>
      </main>
      <Footer />
    </>
  );
}
