import type { SpiralSquare } from "@/features/open-problems/GoldenSpiral";
import type { PlateProject } from "@/features/theorems/PlateStrip";
import type { Reference } from "@/features/references/ReferenceRows";
import type { Diagram } from "@/data/builds";
import type { PathEvent } from "@/data/path";
import { numberedProjects } from "@/data/projects";

/*
 * Neutral example data for the /system page: no facts appear here that
 * are not elsewhere on the site.
 */

export const SCALE = [13, 15, 19, 23, 30, 46, 60];

/** "Title on a rule" in BigName's type is this many em wide (measured).
 * BigName suits text without descenders: the rule would cross them. */
export const NAME_K = 5.845;

// Neutral example squares for the golden spiral: four done, one now,
// three still to come.
export const SPIRAL: SpiralSquare[] = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
  number: n,
  name: n > 1 && n < 6 ? "A named one" : undefined,
  dates: n < 6 ? "Month – Month" : undefined,
  projects: n > 1 && n < 6 ? ["A project"] : [],
  state: n < 5 ? "done" : n === 5 ? "now" : "later",
}));

// A neutral example path: plain events, one linked, one with two links,
// and one still to come after "now".
export const PATH: PathEvent[] = [
  { id: "example-start", at: 2001.5, title: "A start", note: "the first step" },
  {
    id: "example-result",
    at: 2003.3,
    title: "A result",
    note: "links to its page",
    href: "#path-graph-example",
  },
  {
    id: "example-school",
    at: 2004.7,
    title: "A school",
    note: "a month and year",
  },
  {
    id: "example-term",
    at: 2005.9,
    title: "A term",
    note: "two results:",
    links: [
      { text: "one", href: "#path-graph-example" },
      { text: "two", href: "#path-graph-example" },
    ],
  },
  { id: "example-goal", at: 2007.5, title: "The goal", note: "still to come" },
];

// Neutral example references: one row of each icon, the quick one third.
export const REFS: Reference[] = [
  {
    label: "Code",
    title: "Example source code",
    text: "example.org/code",
    href: "#references-example",
    icon: "code",
  },
  {
    label: "Profile",
    title: "An example profile",
    text: "example.org/profile",
    href: "#references-example",
    icon: "person",
  },
  {
    label: "Email",
    title: "Email",
    note: "the fastest way",
    text: "name@example.org",
    href: "mailto:name@example.org",
  },
  {
    label: "PDF",
    title: "An example document",
    text: "open the PDF",
    href: "#references-example",
    icon: "page",
  },
];

export const MARKS = [
  { syntax: "==text==", text: "A key result gets ==a highlighter stroke==." },
  {
    syntax: "((text))",
    text: "One standout figure is ((circled in red pen)).",
  },
  { syntax: "~~text~~", text: "Something replaced is ~~struck through~~." },
  { syntax: "__text__", text: "A phrase to stress gets __a wavy underline__." },
];

/** A neutral example for BuildDiagram (N.6). */
export const EXAMPLE_BUILD: Diagram = {
  width: 1000,
  height: 200,
  nodes: [
    {
      id: "user",
      label: "A visitor",
      x: 10,
      y: 20,
      w: 180,
      h: 56,
      outside: true,
    },
    {
      id: "web",
      label: "Web app",
      sub: "built by the owner",
      x: 280,
      y: 20,
      w: 200,
      h: 56,
    },
    {
      id: "core",
      label: "Core",
      sub: "built by a team",
      x: 560,
      y: 20,
      w: 180,
      h: 56,
      team: true,
    },
    {
      id: "db",
      label: "A database",
      x: 820,
      y: 20,
      w: 170,
      h: 56,
      outside: true,
    },
    { id: "page", label: "A page", x: 280, y: 130, w: 200, h: 56 },
  ],
  edges: [
    { from: "user", to: "web" },
    { from: "web", to: "core" },
    { from: "core", to: "db" },
    { from: "page", to: "web", plain: true },
  ],
  caption: "",
  step: 1,
};

/** Neutral example plates for the plate strip (N.6), newest first. */
export const PLATES: PlateProject[] = [
  [
    "example-theorem",
    "Theorem",
    "N.9",
    "A main result",
    "The one-line lesson it proved.",
    "Mar – Jun 2026",
    2026.17,
    "From Axiom N.1 (example)",
  ],
  [
    "example-lemma",
    "Lemma",
    "N.8",
    "A small result",
    "Smaller, and proved in place.",
    "Sep – Dec 2025",
    2025.67,
    "",
  ],
  [
    "example-plate",
    "Theorem",
    "N.10",
    "An older result",
    "Plates run newest first.",
    "Feb – Jun 2025",
    2025.08,
    "From Axiom N.1 (example)",
  ],
].map(([slug, kind, number, title, theorem, period, start, origin]) => ({
  ...numberedProjects[0],
  slug: slug as string,
  kind: kind as PlateProject["kind"],
  number: number as string,
  title: title as string,
  theorem: theorem as string,
  period: period as string,
  start: start as number,
  uses: [],
  origin: origin as string,
}));
