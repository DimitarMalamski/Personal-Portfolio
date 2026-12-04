import Link from "next/link";
import { PaperSection, StatementLabel } from "@/components/Paper";
import MarginNote from "@/components/MarginNote";
import Marked from "@/components/Marked";
import PlateStrip from "@/components/PlateStrip";
import {
  CameFrom,
  cameFromText,
  ProjectLinks,
  ProofBody,
} from "@/components/Proof";
import { numberedProjects, type NumberedProject } from "@/data/projects";

function StatementHeader({ project: p }: { project: NumberedProject }) {
  return (
    <>
      <h3 id={`theorem-${p.slug}-title`} className="relative">
        {/* The card's own padding moves the margin label 12px; offset it. */}
        <StatementLabel kind={p.kind} number={p.number} offsetClass="lg:mr-11" />
        <span className="font-bold">{p.title}.</span> <i>{p.theorem}</i>
      </h3>
      <p className="mt-1 text-[0.9375rem] text-graphite">
        {p.category}, {p.period}.
      </p>
      <CameFrom uses={p.uses} />
    </>
  );
}

/** A theorem on the home page: the statement, a summary and a link to its proof. */
/** Scribbles in the margin next to some theorems (wide screens only). */
const notes: Record<string, { text: string; className: string }> = {
  keenfinity: { text: "what I’m working on right now", className: "top-7" },
  runway: { text: "it’s live, try it!", className: "bottom-10" },
};

function TheoremCard({ project: p }: { project: NumberedProject }) {
  const note = notes[p.slug];
  return (
    <article
      id={`theorem-${p.slug}`}
      aria-labelledby={`theorem-${p.slug}-title`}
      className="theorem-card relative -mx-3 scroll-mt-20 px-3 py-7"
    >
      {note && <MarginNote className={note.className}>{note.text}</MarginNote>}
      <StatementHeader project={p} />
      <p className="mt-3">
        <Marked text={p.summary} />
      </p>
      <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1">
        <Link
          href={`/proofs/${p.slug}`}
          className="text-pen underline decoration-pen/40 underline-offset-4 hover:decoration-pen"
        >
          Read the proof of Theorem {p.number}
        </Link>
      </div>
      <div className="mt-1">
        <ProjectLinks project={p} />
      </div>
    </article>
  );
}

/** Lemmas are short, so their whole proof stays on the home page. */
function LemmaCard({ project: p }: { project: NumberedProject }) {
  return (
    <article
      id={`theorem-${p.slug}`}
      aria-labelledby={`theorem-${p.slug}-title`}
      className="theorem-card relative -mx-3 scroll-mt-20 px-3 py-7 text-[1.0625rem]"
    >
      <StatementHeader project={p} />
      <ProofBody project={p} />
    </article>
  );
}

export default function Theorems() {
  const theorems = numberedProjects.filter((p) => p.kind === "Theorem");
  const lemmas = numberedProjects.filter((p) => p.kind === "Lemma");
  // Every project as a plate, newest first (ties keep the § order).
  const plates = [...numberedProjects]
    .sort((a, b) => b.start - a.start)
    .map((p) => ({ ...p, origin: cameFromText(p.uses) }));

  return (
    <PaperSection id="projects" number={2} title="Theorems" wide bleed>
      <p className="relative max-w-[38rem]">
        Each project is a theorem: a one-line lesson, with its full proof in
        the appendix. Smaller results are lemmas, proved right here.
        <MarginNote arrow="down-left" className="top-2">
          <span className="block whitespace-nowrap">drag it sideways,</span>
          <span className="block whitespace-nowrap">or pick a plate</span>
        </MarginNote>
      </p>

      <PlateStrip projects={plates} />

      <div className="max-w-[38rem] divide-y divide-rule">
        {theorems.map((p) => (
          <TheoremCard key={p.slug} project={p} />
        ))}
      </div>

      <div className="max-w-[38rem]">
        <h3 className="smallcaps text-graphite">Lemmas</h3>
        <div className="divide-y divide-rule">
          {lemmas.map((p) => (
            <LemmaCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </PaperSection>
  );
}
