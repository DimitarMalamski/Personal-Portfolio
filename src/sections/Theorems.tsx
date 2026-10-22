import { PaperSection, Qed } from "@/components/Paper";
import ProofChart from "@/components/ProofChart";
import TimelineGraph from "@/components/TimelineGraph";
import { numberedProjects, type NumberedProject } from "@/data/projects";

const linkText = { github: "Source code", live: "Live demo" };

/** "a, b and c" */
function listInWords(items: string[]) {
  return items.length < 2
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function TheoremCard({ project: p }: { project: NumberedProject }) {
  const lemma = p.kind === "Lemma";
  const note = p.links.find((l) => l.note)?.note;

  return (
    <article
      id={`theorem-${p.slug}`}
      aria-labelledby={`theorem-${p.slug}-title`}
      className={`theorem-card -mx-3 scroll-mt-20 px-3 py-7 ${lemma ? "text-[1.0625rem]" : ""}`}
    >
      <h3 id={`theorem-${p.slug}-title`}>
        <span className="font-bold">
          {p.kind} {p.number}
        </span>{" "}
        ({p.title}). <i>{p.theorem}</i>
      </h3>
      <p className="mt-1 text-[0.9375rem] text-graphite">
        {p.category}, {p.period}.
      </p>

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

      <TimelineGraph projects={numberedProjects} />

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
