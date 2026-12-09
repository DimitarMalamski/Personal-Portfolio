import { axioms, fontysSemesters, openProblems } from "@/data/profile";
import { projects } from "@/data/projects";

/*
 * Figure 0 under the hero (spec 0008): the path from the first line of code
 * to a degree, as events on a rising curve. Every fact is in docs/FACTS.md;
 * names and dates come from the other data files where they exist.
 */

type PathLink = { text: string; href: string };

export type PathEvent = {
  id: string;
  /** When, as a decimal year (September 2024 is about 2024.67). */
  at: number;
  title: string;
  note: string;
  /** The event is one project: the whole label links to its page. */
  href?: string;
  /** Several projects: their names follow the note, each a link. */
  links?: PathLink[];
};

const project = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`No project "${slug}"`);
  return p;
};
const semester = (n: number) => {
  const s = fontysSemesters.find((x) => x.number === n);
  if (!s) throw new Error(`No semester ${n}`);
  return s;
};
const axiom = (id: string) => {
  const a = axioms.find((x) => x.id === id);
  if (!a) throw new Error(`No axiom "${id}"`);
  return a;
};
const graduation = openProblems.find((p) => p.id === "graduation");

const softuni = axiom("softuni");
const fontys = axiom("fontys");
const eventflow = project("eventflow");
const careerpath = project("careerpath");
const keenfinity = project("keenfinity");
const ml = semester(4);
const internship = semester(5);

export const pathEvents: PathEvent[] = [
  {
    id: "softuni",
    // The month is not known: the middle of the year, and the label says
    // only 2021.
    at: softuni.start + 0.5,
    title: softuni.label,
    note: "from 2021, alongside high school",
  },
  {
    id: "softuni-diploma",
    // April 2024.
    at: 2024.25,
    title: "SoftUni diploma",
    note: "April 2024",
  },
  {
    id: "fontys",
    at: fontys.start,
    title: "Fontys, Bachelor of ICT",
    note: "September 2024",
  },
  {
    id: eventflow.slug,
    at: eventflow.start,
    title: eventflow.title,
    note: `semester ${semester(2).number}`,
    href: `/proofs/${eventflow.slug}`,
  },
  {
    id: careerpath.slug,
    at: careerpath.start,
    title: careerpath.title,
    note: `semester ${semester(3).number}, ${semester(3).name}`,
    href: `/proofs/${careerpath.slug}`,
  },
  {
    id: "machine-learning",
    at: ml.from,
    title: ml.name,
    note: `semester ${ml.number}:`,
    links: ["runway", "dropout-predictor"].map((slug) => ({
      text: project(slug).short,
      href: `/proofs/${slug}`,
    })),
  },
  {
    id: keenfinity.slug,
    at: internship.from,
    title: internship.name,
    note: "Keenfinity Group",
    href: `/proofs/${keenfinity.slug}`,
  },
  {
    id: "softuni-diploma-2",
    // October 2026.
    at: 2026.75,
    title: "SoftUni, 2nd diploma",
    note: "October 2026",
  },
  {
    id: "graduation",
    at: graduation?.start ?? 2028.42,
    title: graduation?.graphTitle ?? "Graduation",
    note: "expected June 2028",
  },
];

/** An event's note in words, with its project names: for lists and labels. */
export function pathNote(e: PathEvent) {
  return e.links
    ? `${e.note} ${e.links.map((l) => l.text).join(", ")}`
    : e.note;
}

/** The years the time axis runs over, January to January. */
export const pathYears = { from: 2021, to: 2028 };
