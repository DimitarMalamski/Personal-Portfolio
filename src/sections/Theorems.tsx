import { ArrowUpRight } from "lucide-react";
import { PaperSection, Qed } from "@/components/Paper";
import ProofChart from "@/components/ProofChart";
import RoseCurve from "@/components/RoseCurve";
import TimelineGraph from "@/components/TimelineGraph";
import { numberedProjects, type NumberedProject } from "@/data/projects";

const linkText = { github: "Source", live: "Live demo" };

function TheoremCard({ project: p }: { project: NumberedProject }) {
  const lemma = p.kind === "Lemma";
  return (
    <article
      id={`theorem-${p.slug}`}
      aria-labelledby={`theorem-${p.slug}-title`}
      className="theorem-card -mx-4 scroll-mt-24 rounded-xl px-4 py-6 sm:-mx-6 sm:px-6"
    >
      <div className="flex items-start gap-4">
        <RoseCurve name={p.slug} size={lemma ? 22 : 30} className="mt-1 shrink-0" />
        <div>
          <h3
            id={`theorem-${p.slug}-title`}
            className={lemma ? "text-base sm:text-lg" : "text-lg sm:text-xl"}
          >
            <span className="font-bold">
              {p.kind} {p.number}
            </span>{" "}
            ({p.title}).{" "}
            <i className="font-normal">{p.theorem}</i>
          </h3>
          <p className="mt-1 font-sans text-sm text-muted">
            {p.category} · {p.period}
          </p>
        </div>
      </div>

      <div
        className={`mt-4 space-y-2 ${lemma ? "text-base" : "text-[1.05rem]"} text-ink/90`}
      >
        {p.proof.map((line, i) => (
          <p key={i}>
            {i === 0 && <i>Proof. </i>}
            {line}
          </p>
        ))}
      </div>

      {p.chart && <ProofChart chart={p.chart} />}

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-sm">
        {p.tech.length > 0 && (
          <p className="text-muted">{p.tech.join(" · ")}</p>
        )}
        {p.links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            title={link.note}
            className="inline-flex items-center gap-1 font-medium text-trace hover:underline"
          >
            {linkText[link.label]}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        ))}
        {p.slug === "keenfinity" && (
          <p className="text-muted">Internal tool, no public code.</p>
        )}
        <span className="ml-auto">
          <Qed />
        </span>
      </div>
      {p.links.some((l) => l.note) && (
        <p className="mt-2 font-sans text-xs text-muted">
          {p.links.find((l) => l.note)?.note}
        </p>
      )}
    </article>
  );
}

export default function Theorems() {
  const theorems = numberedProjects.filter((p) => p.kind === "Theorem");
  const lemmas = numberedProjects.filter((p) => p.kind === "Lemma");

  return (
    <PaperSection id="projects" number={2} title="Theorems" wide>
      <p className="mx-auto max-w-3xl">
        Each project is a theorem: a one-line lesson, followed by its proof.
        Smaller results are lemmas.
      </p>

      <TimelineGraph projects={numberedProjects} />

      <div className="mx-auto max-w-3xl divide-y divide-rule">
        {theorems.map((p) => (
          <TheoremCard key={p.slug} project={p} />
        ))}
      </div>

      <div className="mx-auto max-w-3xl">
        <h3 className="mb-2 mt-4 text-sm uppercase tracking-widest text-muted">
          Lemmas
        </h3>
        <div className="divide-y divide-rule">
          {lemmas.map((p) => (
            <TheoremCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </PaperSection>
  );
}
