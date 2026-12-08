/*
 * Every fact here must be listed in docs/FACTS.md (originally the verified
 * list in notes/redesign-2026/BRIEF.md) or, for the Runway chart, from the
 * project's own development_summary.md. Eventflow is the exception: its text
 * is carried over from the previous version of this site.
 *
 * Hand marks in the text (see components/Marked.tsx): ==highlight==,
 * ((circle)), ~~strike-through~~ and __underline__.
 *
 * Theorem lines are drafts for Dimitar to edit. The `uses` links say where
 * each project came from (FACTS.md, "Where each project came from"): a
 * school, never another project.
 */

export type ProjectLink = {
  label: "github" | "live";
  url: string;
  note?: string;
};

export type ChartSeries = {
  name: string;
  values: number[];
};

export type ProjectChart = {
  title: string;
  caption: string;
  steps: string[];
  series: ChartSeries[];
  /** Plain-language takeaway shown under the chart. */
  takeaway: string;
  /** The proof step it supports (1-based), on the project page. */
  step: number;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  period: string;
  /** One-line lesson, shown as "Theorem 2.n". */
  theorem: string;
  /** Short sentences shown under "Proof." */
  proof: string[];
  /** One or two sentences shown on the home page; the proof page has the rest. */
  summary: string;
  tech: string[];
  /** The main tools, for the project page's meta line. */
  stack?: string;
  links: ProjectLink[];
  featured: boolean;
  /** Low-key projects are shown smaller and listed last, as lemmas. */
  lowKey?: boolean;
  /** Name for the graph when the title is over 18 characters; must fit a box. */
  short: string;
  /** Where this project came from: axiom ids, or none. */
  uses: string[];
  /** Start as a decimal year (2025.67 = September 2025), for ordering. */
  start: number;
  /** A 960 × 720 screenshot in public/plates/, shown on the project's plate. */
  shot?: string;
  /** The screenshot is light on dark: invert it so its text becomes ink. */
  shotDark?: boolean;
  chart?: ProjectChart;
};

export const projects: Project[] = [
  {
    slug: "blooms-and-bakes-boutique",
    short: "Blooms & Bakes",
    uses: ["softuni"],
    title: "Blooms & Bakes Boutique",
    category: "SoftUni graduation project",
    period: "Sep 2023 – Feb 2024",
    theorem: "A course isn’t done until you build something.",
    proof: [
      "A web application for the ASP.NET Advanced course.",
      "It completed my ==first diploma==, Software Engineer with C#.",
    ],
    summary:
      "My SoftUni graduation project, a C# / ASP.NET web application. It completed my first diploma.",
    tech: ["C#", "ASP.NET"],
    stack: "C#, ASP.NET",
    links: [
      {
        label: "github",
        url: "https://github.com/DimitarMalamski/Blooms-Bakes-Boutique",
      },
    ],
    featured: true,
    lowKey: true,
    // September 2023.
    start: 2023.67,
  },
  {
    slug: "eventflow",
    shot: "/plates/eventflow.webp",
    short: "Eventflow",
    uses: ["fontys"],
    title: "Eventflow",
    category: "Individual project in my second semester at Fontys",
    period: "Feb – Jun 2025",
    theorem: "Structure first, features second.",
    proof: [
      "A calendar web app for national holidays, personal and shared events, reminders and invitations.",
      "Built around clean architecture and SOLID principles, with authentication and authorization.",
      "Documented with UML, tested and deployed as part of the semester.",
    ],
    summary:
      "A calendar web app for national holidays, personal and shared events, reminders and invitations, built with clean architecture and SOLID principles.",
    tech: ["C#", "ASP.NET MVC", "SQL Server"],
    stack: "C#, ASP.NET MVC, SQL Server",
    links: [
      { label: "github", url: "https://github.com/DimitarMalamski/Eventflow" },
    ],
    featured: true,
    lowKey: true,
    // Semester 2 at Fontys: February to June 2025.
    start: 2025.08,
  },
  {
    slug: "careerpath",
    shot: "/plates/careerpath.webp",
    shotDark: true,
    short: "CareerPath",
    uses: ["fontys"],
    title: "CareerPath",
    category: "Solo project",
    period: "Sep 2025 – Feb 2026",
    theorem: "A solo project can run like a team’s.",
    proof: [
      "A full-stack job platform I built alone, with hexagonal architecture and AI job matching through OpenAI.",
      "Over ==80% test coverage==: unit tests, integration tests with Testcontainers and end-to-end tests with Playwright.",
      "GitLab CI with SonarQube and Trivy scans, shipped with Docker.",
      "In October 2026 I cleaned hardcoded secrets out of the repository.",
    ],
    summary:
      "A solo full-stack job platform with hexagonal architecture, AI job matching, __80%+ test coverage__ and a CI pipeline with quality and security scans.",
    tech: [
      "Java",
      "Spring Boot",
      "Angular",
      "PostgreSQL",
      "OpenAI",
      "Testcontainers",
      "Playwright",
      "GitLab CI",
      "SonarQube",
      "Trivy",
      "Docker",
    ],
    stack: "Java / Spring Boot, Angular, PostgreSQL",
    links: [
      { label: "github", url: "https://github.com/DimitarMalamski/CareerPath" },
    ],
    featured: true,
    start: 2025.67,
  },
  {
    slug: "sofft-dashboard",
    short: "SOFFT",
    uses: ["fontys"],
    title: "SOFFT Dashboard",
    category: "Team project for the client BAS World",
    period: "Sep 2025 – Feb 2026",
    theorem: "Six people, one dashboard.",
    proof: [
      "A sales analytics dashboard for the client BAS World.",
      "I was ==Scrum Master== in a team of six.",
      "I built the Sales and Offers pages, the Overview filters and the GEO heatmap.",
    ],
    summary:
      "A sales analytics dashboard for BAS World. __Scrum Master__ in a team of six; built the Sales and Offers pages, Overview filters and GEO heatmap.",
    tech: [],
    stack: "React, Spring Boot, MySQL",
    links: [
      {
        label: "github",
        url: "https://github.com/DimitarMalamski/SOFFT-Dashboard",
      },
    ],
    featured: true,
    start: 2025.67,
  },
  {
    slug: "dropout-predictor",
    short: "Dropout Predictor",
    uses: ["fontys"],
    title: "Student Dropout Predictor",
    category: "Machine learning project",
    period: "Feb – Apr 2026",
    theorem: "You can leave sensitive data out and still predict well.",
    proof: [
      "A model that predicts which students are at risk of dropping out.",
      "Without sensitive features it still reached ==89.7% accuracy== (F1 score 0.86).",
      "Lowering the decision threshold to 0.3 caught ==91% of at-risk students==.",
    ],
    summary:
      "Predicts students at risk of dropping out. Without sensitive features it still reached ((89.7% accuracy)); a 0.3 threshold caught ==91% of at-risk students==.",
    tech: [],
    links: [],
    featured: true,
    lowKey: true,
    start: 2026.08,
  },
  {
    slug: "runway",
    shot: "/plates/runway.webp",
    shotDark: true,
    short: "Runway",
    uses: ["fontys"],
    title: "Runway AI Stylist",
    category: "Machine learning project, live online",
    period: "Apr – Jun 2026",
    theorem: "Real-world data beats a clean test score.",
    proof: [
      "Upload a garment and get outfit suggestions. 19 documented experiments.",
      "90 targeted training images raised real-world garment-type accuracy from ==75.0% to 88.75%== (80-image test set).",
      "MobileNetV3 replaced ~~ResNet34~~ as the style model: the best real-world style accuracy at about a fifth of the size.",
      "CLIP ranking cut bad recommendations from ==6 to 1 out of 32==.",
    ],
    summary:
      "Upload a garment, get outfit suggestions. 19 experiments; targeted data raised real-world garment-type accuracy from ((75.0% to 88.75%)).",
    tech: ["MobileNetV3", "ResNet34", "CLIP", "Hugging Face Spaces"],
    stack: "Next.js, FastAPI, MobileNetV3, CLIP",
    links: [
      {
        label: "live",
        url: "https://outfit-recommendation-project.vercel.app",
        note: "The backend may be asleep; the first request can take a minute.",
      },
      {
        label: "github",
        url: "https://github.com/DimitarMalamski/outfit-recommendation-project",
      },
    ],
    featured: true,
    start: 2026.25,
    chart: {
      title: "Style accuracy: clean test set vs real photos",
      caption:
        "Real numbers from the project’s experiment log (80 real-world photos).",
      steps: ["Baseline", "Fine-tuning", "More targeted data", "MobileNetV3"],
      series: [
        { name: "Clean test set", values: [0.8417, 0.9417, 0.8667, 0.8167] },
        { name: "Real photos", values: [0.475, 0.425, 0.6, 0.625] },
      ],
      takeaway:
        "Fine-tuning made the clean score go up but real photos got worse. Better training data is what moved the real-world line.",
      step: 3,
    },
  },
  {
    slug: "nanko",
    short: "Nanko",
    uses: [],
    title: "Nanko",
    category: "Volunteer work for an early-stage startup",
    period: "Jun – Aug 2026",
    theorem: "Security belongs on the server.",
    proof: [
      "Sole developer of a React Native app for an early-stage babysitting startup.",
      "Found that paid chat was ==only locked inside the app, not on the server==.",
      "165 tests and CI.",
    ],
    summary:
      "Sole developer of a React Native / Expo app for an early-stage babysitting startup; 165 tests and CI.",
    tech: ["React Native", "Expo"],
    stack: "React Native / Expo, TypeScript",
    links: [],
    featured: true,
    lowKey: true,
    start: 2026.42,
  },
  {
    slug: "keenfinity",
    short: "Keenfinity",
    uses: ["fontys"],
    title: "AI log diagnostics",
    category: "Internship at Keenfinity Group (Inspiring Audio)",
    period: "Sep 2026 – Feb 2027",
    theorem: "Measure before you trust.",
    proof: [
      "An internal tool that turns large conference-system log files into plain-English root-cause reports for support engineers. Every claim is checked in code against a cited log line.",
      "I measured the document search on real historical logs: it was ((right about 1 in 3 times)). I added ranking by product line, document type and software version.",
      "I found and fixed a ==silent bug== that switched off 2 features on every multi-file upload.",
      "Identifiers are masked before any call to an external LLM.",
    ],
    summary:
      "An internal LLM-based tool that turns conference-system log files into plain-English root-cause reports, with ==every claim checked against a cited log line==.",
    tech: [],
    links: [],
    featured: true,
    start: 2026.67,
  },
];

export type NumberedProject = Project & {
  kind: "Theorem" | "Lemma";
  number: string;
};

/**
 * Projects in the order §2 shows them: main projects as theorems (newest
 * first), then the low-key ones as lemmas, numbered 2.1, 2.2, … like LaTeX.
 */
export const numberedProjects: NumberedProject[] = [
  ...projects.filter((p) => !p.lowKey),
  ...projects.filter((p) => p.lowKey),
]
  .map((p, i) => ({ p, i }))
  .sort(
    (a, b) =>
      Number(!!a.p.lowKey) - Number(!!b.p.lowKey) ||
      b.p.start - a.p.start ||
      a.i - b.i,
  )
  .map(({ p }, i) => ({
    ...p,
    kind: p.lowKey ? "Lemma" : "Theorem",
    number: `2.${i + 1}`,
  }));

/** The order of the plates in §2 and of "Previous" / "Next" on the
 * project pages: newest first (ties keep the § order). */
export const plateOrder: NumberedProject[] = [...numberedProjects].sort(
  (a, b) => b.start - a.start,
);
