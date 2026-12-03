/*
 * Personal facts. Every one must be listed in docs/FACTS.md.
 * Ask Dimitar before adding anything new here.
 */

export const profile = {
  name: "Dimitar Malamski",
  tagline: "I build software where art meets math.",
  role: "Software engineering student · Eindhoven",
  email: "mitemalamata@gmail.com",
  cv: "/Dimitar_Malamski_CV.pdf",
};

export const now = [
  {
    label: "Working",
    text: "Software Engineering Intern at Keenfinity Group (Inspiring Audio), Eindhoven, Sep 2026 – Feb 2027",
  },
  { label: "Learning", text: "Dutch (A2)" },
  { label: "Studying", text: "Calculus, for the TU Delft bridging programme" },
];

/**
 * The starting points the projects build on, shown as axioms in the §2
 * figure. Their ids are what projects list in `uses`. `start` (a decimal
 * year) only orders them in the figure; `period` is read out with each node.
 */
export const axioms = [
  {
    id: "math-school",
    number: "A.1",
    label: "Mathematics high school",
    short: "Math school",
    start: 2019,
    period: "2019 – 2024",
    detail: "“Academic Sergey Pavlovich Korolyov”, Blagoevgrad, 2019 – 2024",
  },
  {
    id: "softuni",
    number: "A.2",
    label: "SoftUni",
    short: "SoftUni",
    start: 2021,
    period: "since 2021",
    detail:
      "Started alongside high school in 2021. Excellent 6.00 / 6.00.",
  },
  {
    id: "fontys",
    number: "A.3",
    label: "Fontys ICT",
    short: "Fontys",
    // September 2024.
    start: 2024.67,
    period: "since Sep 2024",
    detail: "Bachelor of ICT in Eindhoven since September 2024.",
  },
];

export const corollary = {
  graduation: "Bachelor of ICT at Fontys, expected June 2028",
  next: "a master’s at TU Delft in embedded systems or computer science",
  /** What the corollary builds on, for the §2 graph (DRAFT, like `uses`). */
  uses: ["keenfinity"],
};

export type OpenProblem = {
  id: string;
  /** A problem is certain to be worked on; a conjecture is only a plan. */
  kind: "Problem" | "Conjecture";
  name: string;
  statement: string;
  status: string;
  /** Title of its box in the §2 figure. */
  graphTitle: string;
  /** How its date is read out with its node in the figure. */
  when: string;
  /** Expected date as a decimal year, for ordering; none if it is only a plan. */
  start?: number;
  /** What it builds on, for the §2 graph (DRAFT, like `uses` in projects). */
  uses: string[];
};

/** §3: what is still open, in order. Numbered 3.1, 3.2, … automatically. */
export const openProblems: OpenProblem[] = [
  {
    id: "graduation",
    kind: "Problem",
    name: "graduation",
    statement: "Graduate from Fontys with a Bachelor of ICT.",
    status:
      "In progress since September 2024; graduation is expected in June 2028.",
    graphTitle: "Graduation",
    when: "expected June 2028",
    // June 2028.
    start: 2028.42,
    // The Keenfinity internship counts toward the degree.
    uses: ["keenfinity"],
  },
  {
    id: "masters",
    kind: "Conjecture",
    name: "a master’s",
    statement:
      "A master’s, possibly at TU Delft, in embedded systems or computer science.",
    status:
      "Open: a plan, not certain. To prepare, I am self-studying calculus for the TU Delft bridging programme.",
    graphTitle: "A master’s",
    when: "a plan, not certain",
    uses: ["graduation"],
  },
];

export const numberedOpenProblems = openProblems.map((p, i) => ({
  ...p,
  number: `3.${i + 1}`,
}));

export const skills = {
  Languages: ["Python", "Java", "C#", "TypeScript", "JavaScript", "SQL"],
  Frameworks: [
    "React",
    "Angular",
    "React Native",
    "Spring Boot",
    "FastAPI",
    ".NET",
  ],
  "Machine learning": ["PyTorch", "scikit-learn", "pandas"],
  "Cloud and delivery": ["Azure", "Docker", "CI/CD"],
};

export const personal = ["Gym (mornings)", "Fashion", "Mathematics", "Music"];

/** §4, written like bibliography entries. */
export const references = [
  {
    label: "GitHub",
    title: "Projects and source code",
    text: "github.com/DimitarMalamski",
    href: "https://github.com/DimitarMalamski",
  },
  {
    label: "LinkedIn",
    title: "Professional profile",
    text: "in/dimitar-malamski",
    href: "https://www.linkedin.com/in/dimitar-malamski-a00253238/",
  },
  {
    label: "Email",
    title: "Email",
    text: "mitemalamata@gmail.com",
    href: "mailto:mitemalamata@gmail.com",
  },
  {
    label: "PDF",
    title: "Curriculum vitae",
    text: "open the PDF",
    href: "/Dimitar_Malamski_CV.pdf",
  },
];
