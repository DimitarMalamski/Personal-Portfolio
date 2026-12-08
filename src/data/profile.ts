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
  { label: "Learning", text: "Dutch (A1, starting A2)" },
  {
    label: "Self-studying",
    text: "Calculus, for the TU Delft bridging programme",
  },
];

/**
 * The front matter under the hero, like a paper's byline: the key facts at
 * a glance. Contact uses the email, LinkedIn and GitHub entries of §4.
 */
export const frontMatter = [
  {
    label: "Now",
    text: "Software Engineering Intern at Keenfinity Group, Eindhoven, until Feb 2027",
  },
  {
    label: "Studying",
    text: "Bachelor of ICT at Fontys, graduation expected June 2028",
  },
];

/**
 * The starting points the projects came from, shown as axioms in the §2
 * figure. Their ids are what projects list in `uses`; an axiom's own `uses`
 * says where it came from (high school led to Fontys). `start` (a decimal
 * year) only orders them in the figure; `period` is read out with each node.
 */
export const axioms = [
  {
    id: "high-school",
    number: "A.1",
    label: "High school",
    short: "High school",
    uses: [] as string[],
    start: 2019,
    period: "2019 – 2024",
    detail: "“Academic Sergey Pavlovich Korolyov”, Blagoevgrad, 2019 – 2024",
  },
  {
    id: "softuni",
    number: "A.2",
    label: "SoftUni",
    short: "SoftUni",
    uses: [],
    start: 2021,
    // First diploma April 2024; after a break, the second in October 2026.
    period: "2021 – 2024, then 2026",
    detail:
      "Started alongside high school in 2021. Excellent 6.00 / 6.00.",
  },
  {
    id: "fontys",
    number: "A.3",
    label: "Fontys ICT",
    short: "Fontys",
    uses: ["high-school"],
    // September 2024.
    start: 2024.67,
    period: "since Sep 2024",
    detail: "Bachelor of ICT in Eindhoven since September 2024.",
  },
];

/** The Fontys semesters that have projects on the site (semester 1 has none). */
export const fontysSemesters = [
  {
    number: 2,
    name: "Software",
    dates: "Feb – Jun 2025",
    // Decimal years, for the brace on the time axis.
    from: 2025.083,
    to: 2025.5,
    projects: ["eventflow"],
  },
  {
    number: 3,
    name: "Full-Stack",
    dates: "Sep 2025 – Feb 2026",
    // Decimal years, for the brace on the time axis.
    from: 2025.667,
    to: 2026.083,
    projects: ["careerpath", "sofft-dashboard"],
  },
  {
    number: 4,
    name: "Machine Learning",
    dates: "Feb – Jun 2026",
    // Decimal years, for the brace on the time axis.
    from: 2026.083,
    to: 2026.5,
    projects: ["dropout-predictor", "runway"],
  },
  {
    number: 5,
    name: "Internship",
    dates: "Sep 2026 – Feb 2027",
    // Decimal years, for the brace on the time axis.
    from: 2026.667,
    to: 2027.125,
    projects: ["keenfinity"],
  },
];

export type FontysTerm = {
  number: number;
  name?: string;
  dates?: string;
  /** Decimal years; none when FACTS.md has no dates for it yet. */
  from?: number;
  to?: number;
  projects: string[];
};

/**
 * All eight semesters of the bachelor (September 2024 to June 2028), for
 * §3's golden spiral: semester 1 (no projects), the ones above, and 6, 7
 * and 8, which have no names or dates in FACTS.md yet, so they get none.
 */
export const fontysTerms: FontysTerm[] = [
  {
    number: 1,
    dates: "Sep 2024 – Feb 2025",
    from: 2024.667,
    to: 2025.083,
    projects: [],
  },
  ...fontysSemesters,
  { number: 6, projects: [] },
  { number: 7, projects: [] },
  { number: 8, projects: [] },
];

export type TermState = "done" | "now" | "later";

/** A date as a decimal year (1 September 2026 is about 2026.667). */
export function decimalYear(d: Date) {
  return d.getFullYear() + (d.getMonth() + (d.getDate() - 1) / 31) / 12;
}

/**
 * Done once its end has passed, now while today falls in it, otherwise
 * still to come. A semester without dates stays "still to come" until its
 * dates are added.
 */
export function termState(t: FontysTerm, today: number): TermState {
  if (t.to === undefined || t.from === undefined) return "later";
  if (today >= t.to) return "done";
  if (today >= t.from) return "now";
  return "later";
}

/** Work that is neither SoftUni nor Fontys, labelled on its own in §2. */
export const otherWork = [{ name: "Volunteer work", projects: ["nanko"] }];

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
  /** What it comes from, for the arrows in the §2 graph. */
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
    when: "expected Jun 2028",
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

/** §4: one row each, in this order ([1]–[4]). */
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
    /** Said instead of the label on its row: it is the quickest way. */
    note: "the fastest way",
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
