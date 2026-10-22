import { Fragment } from "react";
import { PaperSection, Qed, StatementLabel } from "@/components/Paper";
import ProofChart from "@/components/ProofChart";
import LemmaGraph from "@/components/LemmaGraph";
import { axioms } from "@/data/profile";
import { numberedProjects, type NumberedProject } from "@/data/projects";

const linkText = { github: "Source code", live: "Live demo" };

/** "a, b and c" */
function listInWords(items: string[]) {
  return items.length < 2
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

type Citation = { label: string; title: string; href: string };

/** Everything a project can build on, for the "Builds on …" line. */
const citable = new Map<string, Citation>([
  ...axioms.map((a): [string, Citation] => [
    a.id,
    { label: `Axiom ${a.number}`, title: a.label, href: "#definition" },
  ]),
  ...numberedProjects.map((p): [string, Citation] => [
    p.slug,
    { label: `${p.kind} ${p.number}`, title: p.title, href: `#theorem-${p.slug}` },
  ]),
]);

function BuildsOn({ uses }: { uses: string[] }) {
  const items = uses.flatMap((id) => citable.get(id) ?? []);
  if (!items.length) return null;
  return (
    <p className="mt-1 text-[0.9375rem] text-graphite">
      Builds on{" "}
      {items.map((item, i) => (
        <Fragment key={item.href + i}>
          {i > 0 && (i === items.length - 1 ? " and " : ", ")}
          <a
            href={item.href}
            className="underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-ink"
          >
            {item.label}
          </a>{" "}
          ({item.title})
        </Fragment>
      ))}
      .
    </p>
  );
}

function TheoremCard({ project: p }: { project: NumberedProject }) {
  const lemma = p.kind === "Lemma";
  const note = p.links.find((l) => l.note)?.note;

  return (
    <article
      id={`theorem-${p.slug}`}
      aria-labelledby={`theorem-${p.slug}-title`}
      className={`theorem-card relative -mx-3 scroll-mt-20 px-3 py-7 ${lemma ? "text-[1.0625rem]" : ""}`}
    >
      <h3 id={`theorem-${p.slug}-title`} className="relative">
        {/* The card's own padding moves the margin label 12px; offset it. */}
        <StatementLabel kind={p.kind} number={p.number} offsetClass="lg:mr-11" />
        <span className="font-bold">{p.title}.</span> <i>{p.theorem}</i>
      </h3>
      <p className="mt-1 text-[0.9375rem] text-graphite">
        {p.category}, {p.period}.
      </p>
      <BuildsOn uses={p.uses} />

      <div className="mt-4 space-y-2">
        {p.proof.map((line, i) => (
          <p key={i}>
            {i === 0 && <i>Proof. </i>}
            {line}
          </p>
        ))}
      </div>

      {p.chart && <ProofChart chart={p.chart} />}

      <div className="mt-3 space-y-1 text-[0.9375rem] text-graphite">
        {p.tech.length > 0 && <p>Built with {listInWords(p.tech)}.</p>}
        {p.slug === "keenfinity" && (
          <p>An internal tool, so there is no public code.</p>
        )}
        {p.links.length > 0 && (
          <p className="flex flex-wrap gap-x-5">
            {p.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                className="text-pen underline decoration-pen/40 underline-offset-4 hover:decoration-pen"
              >
                {linkText[link.label]}
              </a>
            ))}
          </p>
        )}
        {note && <p className="text-sm">{note}</p>}
      </div>
      <p className="text-right">
        <Qed />
      </p>
    </article>
  );
}

export default function Theorems() {
  const theorems = numberedProjects.filter((p) => p.kind === "Theorem");
  const lemmas = numberedProjects.filter((p) => p.kind === "Lemma");

  return (
    <PaperSection id="projects" number={2} title="Theorems" wide>
      <p className="max-w-[38rem]">
        Each project is a theorem: a one-line lesson, followed by its proof.
        Smaller results are lemmas.
      </p>

      <LemmaGraph projects={numberedProjects} />

      <div className="max-w-[38rem] divide-y divide-rule">
        {theorems.map((p) => (
          <TheoremCard key={p.slug} project={p} />
        ))}
      </div>

      <div className="max-w-[38rem]">
        <h3 className="smallcaps text-graphite">Lemmas</h3>
        <div className="divide-y divide-rule">
          {lemmas.map((p) => (
            <TheoremCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </PaperSection>
  );
}
