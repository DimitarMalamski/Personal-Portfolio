import { Fragment } from "react";
import CitePreview, { type CitedStatement } from "@/components/CitePreview";
import { Qed } from "@/components/Paper";
import ProofChart from "@/components/ProofChart";
import Marked from "@/components/Marked";
import { axioms, numberedOpenProblems } from "@/data/profile";
import { numberedProjects, type NumberedProject } from "@/data/projects";

/*
 * Pieces of the project pages in the appendix, some also used on the home
 * page. All links are absolute so they work from either place.
 */

type Citation = {
  label: string;
  title: string;
  href: string;
  /** The cited statement, shown on a slip on hover or focus. */
  cited: CitedStatement;
};

/** Where a project's full write-up lives: its own page. */
export function proofHref(p: NumberedProject) {
  return `/proofs/${p.slug}`;
}

const citable = new Map<string, Citation>([
  ...axioms.map((a): [string, Citation] => [
    a.id,
    {
      label: `Axiom ${a.number}`,
      title: a.label,
      href: "/#definition",
      cited: { heading: `Axiom ${a.number} (${a.label})`, text: a.detail },
    },
  ]),
  ...numberedProjects.map((p): [string, Citation] => [
    p.slug,
    {
      label: `${p.kind} ${p.number}`,
      title: p.title,
      href: proofHref(p),
      cited: {
        heading: `${p.kind} ${p.number} (${p.title})`,
        text: p.theorem,
        italic: true,
      },
    },
  ]),
]);

/** "a, b and c" */
export function listInWords(items: string[]) {
  return items.length < 2
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function CitationList({ lead, items }: { lead: string; items: Citation[] }) {
  if (!items.length) return null;
  return (
    <p className="mt-1 text-[0.9375rem] text-graphite">
      {lead}{" "}
      {items.map((item, i) => (
        <Fragment key={item.label}>
          {i > 0 && (i === items.length - 1 ? " and " : ", ")}
          <CitePreview
            href={item.href}
            cited={item.cited}
            className="cite underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-ink"
          >
            {item.label}
          </CitePreview>{" "}
          ({item.title})
        </Fragment>
      ))}
      .
    </p>
  );
}

/** Where a project came from: "From Axiom A.3 (Fontys ICT)." */
/**
 * CameFrom as plain text ("From Axiom A.3 (Fontys ICT)"), for places that
 * are already a link themselves (a plate in PlateStrip). Empty if none.
 */
export function cameFromText(uses: string[]) {
  const items = uses.flatMap((id) => citable.get(id) ?? []);
  if (!items.length) return "";
  return `From ${listInWords(items.map((c) => `${c.label} (${c.title})`))}`;
}

export function CameFrom({ uses }: { uses: string[] }) {
  return (
    <CitationList
      lead="From"
      items={uses.flatMap((id) => citable.get(id) ?? [])}
    />
  );
}

/**
 * What this result leads to, the other direction of the graph: other
 * results, or an open problem it counts toward (the internship counts
 * toward graduation).
 */
export function LeadsTo({ slug }: { slug: string }) {
  const results: Citation[] = numberedProjects
    .filter((p) => p.uses.includes(slug))
    .map((p) => citable.get(p.slug)!);
  const problems: Citation[] = numberedOpenProblems
    .filter((p) => p.uses.includes(slug))
    .map((p) => ({
      label: `${p.kind} ${p.number}`,
      title: p.name,
      href: "/#open-problems",
      cited: {
        heading: `${p.kind} ${p.number} (${p.name})`,
        text: p.statement,
        note: p.status,
        italic: p.kind === "Conjecture",
      },
    }));
  return (
    <>
      <CitationList lead="Leads to" items={results} />
      <CitationList lead="Counts toward" items={problems} />
    </>
  );
}

const linkText = { github: "Source code", live: "Live demo" };

/** Live demo / source links, plus the notes that go with them. */
export function ProjectLinks({ project: p }: { project: NumberedProject }) {
  const note = p.links.find((l) => l.note)?.note;
  return (
    <div className="space-y-1 text-[0.9375rem] text-graphite">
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
  );
}

/** "Proof. …", any chart, the tools used, links and the closing ∎. */
export function ProofBody({
  project: p,
  chartNumber,
  links = true,
}: {
  project: NumberedProject;
  /** The chart's figure number on the page. */
  chartNumber?: string;
  /** Show the links here (the project page shows them at its end). */
  links?: boolean;
}) {
  return (
    <>
      <div className="mt-4 space-y-2">
        {p.proof.map((line, i) => (
          <p key={i}>
            {i === 0 && <i>Proof. </i>}
            <Marked text={line} />
          </p>
        ))}
      </div>

      {p.chart && <ProofChart chart={p.chart} number={chartNumber} />}

      <div className="mt-3 space-y-1 text-[0.9375rem] text-graphite">
        {p.tech.length > 0 && <p>Built with {listInWords(p.tech)}.</p>}
      </div>
      {links && (
        <div className="mt-1">
          <ProjectLinks project={p} />
        </div>
      )}
      <p className="text-right">
        <Qed />
      </p>
    </>
  );
}
