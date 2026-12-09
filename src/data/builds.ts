/*
 * What each project page shows besides its proof: screenshots and a diagram
 * of how the project is built (BuildDiagram). Every part and label comes
 * from docs/FACTS.md; labels read from a project's own code are listed
 * there as "sourced", with the file they came from.
 *
 * Diagram coordinates are in the SVG's own units (the viewBox), so the
 * drawing scales with the page. An edge from A to B means A uses B (a
 * project reference, a call, a dependency).
 */

export type Screenshot = {
  src: string;
  /** The page it shows, for the alt text: "Screenshot of <page> in <project>". */
  page: string;
  width: number;
  height: number;
  /** Light text on a dark page: invert it so its text becomes ink. */
  dark?: boolean;
};

export type DiagramNode = {
  id: string;
  label: string;
  sub?: string;
  /** Top left corner and size, in viewBox units. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Outside the project (a database, a service, a user): dashed pencil. */
  outside?: boolean;
  /** Built by the team, not by Dimitar: solid pencil instead of pen. */
  team?: boolean;
  /** Drawn as a hexagon inside its box (the domain of a hexagonal app). */
  hex?: boolean;
};

type DiagramEdge = {
  from: string;
  to: string;
  /** A control point to bend the line around a box in its way. */
  via?: [number, number];
  /** A plain line without an arrowhead ("part of"). */
  plain?: boolean;
};

export type Diagram = {
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  /** Background outlines (the rings of a hexagonal architecture). */
  rings?: {
    points: string;
    dashed?: boolean;
    label: string;
    lx: number;
    ly: number;
  }[];
  /** "Figure n. How it is built." comes first, then this. */
  caption: string;
  /** The proof step it supports (1-based: the proof line in projects.ts). */
  step: number;
  /** A pipeline: an arrow means "then", not "uses". */
  flow?: boolean;
};

/*
 * Each figure names the proof step it supports (`step`, 1-based: the proof
 * line in projects.ts), and the project page shows it inside that step.
 * Within a step: screenshots, diagram, pipeline, chart, extra figure.
 */
export type Build = {
  /** The first is the lead screenshot; the rest form the gallery. */
  shots?: Screenshot[];
  /** The proof step the screenshots (lead and gallery) support. */
  shotsStep?: number;
  leadCaption?: string;
  galleryCaption?: string;
  diagram?: Diagram;
  /** The CI pipeline, read from the project's own CI files. */
  pipeline?: Diagram;
  /** A figure of its own after the diagram (see ProjectFigures). */
  extra?: { kind: "test-pyramid" | "dropout-numbers"; step: number };
};

/** A regular hexagon-ish outline centred on (cx, cy). */
function hexagon(cx: number, cy: number, rx: number, ry: number) {
  const h = ry / 2;
  return [
    [cx, cy - ry],
    [cx + rx, cy - h],
    [cx + rx, cy + h],
    [cx, cy + ry],
    [cx - rx, cy + h],
    [cx - rx, cy - h],
  ]
    .map((p) => p.join(","))
    .join(" ");
}

export const builds: Record<string, Build> = {
  careerpath: {
    shots: [
      {
        src: "/projects/careerpath/job-details.webp",
        page: "a job's details, with its AI match",
        width: 1440,
        height: 900,
        dark: true,
      },
      {
        src: "/projects/careerpath/home.webp",
        page: "the home page",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/careerpath/jobs.webp",
        page: "the matched jobs",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/careerpath/profile.webp",
        page: "the profile page",
        width: 1440,
        height: 900,
      },
    ],
    shotsStep: 1,
    leadCaption:
      "A job's details in the working app: the AI's match score, its explanation, and the matched and missing skills (sample data).",
    galleryCaption:
      "The home page, the matched jobs and the profile page (sample data).",
    diagram: {
      width: 1000,
      height: 560,
      rings: [
        {
          points: hexagon(500, 280, 270, 260),
          label: "adapters",
          lx: 500,
          ly: 52,
        },
        {
          points: hexagon(500, 280, 175, 175),
          dashed: true,
          label: "application",
          lx: 500,
          ly: 140,
        },
      ],
      nodes: [
        {
          id: "ui",
          label: "Angular frontend",
          sub: "in the browser",
          x: 0,
          y: 70,
          w: 180,
          h: 56,
          outside: true,
        },
        {
          id: "api",
          label: "REST API",
          sub: "Job, Profile controllers",
          x: 140,
          y: 205,
          w: 205,
          h: 56,
        },
        {
          id: "jwt",
          label: "JWT security",
          sub: "a filter on each request",
          x: 140,
          y: 375,
          w: 205,
          h: 56,
        },
        {
          id: "svc",
          label: "Application services",
          sub: "6 services",
          x: 398,
          y: 372,
          w: 204,
          h: 54,
        },
        {
          id: "dom",
          label: "Domain",
          sub: "model and 5 ports",
          x: 410,
          y: 195,
          w: 180,
          h: 150,
          hex: true,
        },
        {
          id: "jpa",
          label: "JPA adapters",
          sub: "3 repository adapters",
          x: 660,
          y: 165,
          w: 180,
          h: 56,
        },
        {
          id: "ai",
          label: "AI adapter",
          sub: "job matching",
          x: 660,
          y: 325,
          w: 180,
          h: 56,
        },
        {
          id: "ws",
          label: "WebSocket",
          sub: "new jobs, live",
          x: 560,
          y: 470,
          w: 170,
          h: 56,
        },
        {
          id: "db",
          label: "PostgreSQL",
          sub: "database",
          x: 830,
          y: 40,
          w: 160,
          h: 56,
          outside: true,
        },
        {
          id: "oa",
          label: "OpenAI",
          sub: "API",
          x: 830,
          y: 470,
          w: 160,
          h: 56,
          outside: true,
        },
      ],
      edges: [
        { from: "ui", to: "api" },
        { from: "api", to: "svc" },
        { from: "jwt", to: "dom" },
        { from: "svc", to: "dom" },
        { from: "svc", to: "ws" },
        { from: "jpa", to: "dom" },
        { from: "jpa", to: "db" },
        { from: "ai", to: "dom" },
        { from: "ai", to: "oa" },
      ],
      caption:
        "Hexagonal architecture: the domain sits in the middle and knows nothing about the database, the web or OpenAI. The adapters plug into its five ports, so the arrows point inwards.",
      step: 1,
    },
    // FACTS.md, CareerPath, "the CI pipeline": .gitlab-ci.yml and
    // .gitlab/ci/{feature,dev,main}.yml. The lines above the boxes are the
    // branches each part runs on.
    pipeline: {
      width: 1000,
      height: 122,
      flow: true,
      rings: [
        { points: "5,38 457,38", label: "feature branches", lx: 231, ly: 26 },
        { points: "483,38 799,38", label: "dev branch", lx: 641, ly: 26 },
        { points: "825,38 995,38", label: "main branch", lx: 910, ly: 26 },
      ],
      nodes: [
        {
          id: "lint",
          label: "Lint",
          sub: "ESLint, Checkstyle",
          x: 5,
          y: 56,
          w: 140,
          h: 56,
        },
        {
          id: "unit",
          label: "Build and test",
          sub: "unit tests, coverage",
          x: 171,
          y: 56,
          w: 130,
          h: 56,
        },
        {
          id: "sonar",
          label: "SonarQube",
          sub: "code analysis",
          x: 327,
          y: 56,
          w: 130,
          h: 56,
        },
        {
          id: "int",
          label: "Integration tests",
          sub: "Testcontainers Cloud",
          x: 483,
          y: 56,
          w: 160,
          h: 56,
        },
        {
          id: "trivy",
          label: "Trivy",
          sub: "image scan",
          x: 669,
          y: 56,
          w: 130,
          h: 56,
        },
        {
          id: "docker",
          label: "Docker images",
          sub: "run on a Raspberry Pi",
          x: 825,
          y: 56,
          w: 170,
          h: 56,
        },
      ],
      edges: [
        { from: "lint", to: "unit" },
        { from: "unit", to: "sonar" },
        { from: "sonar", to: "int" },
        { from: "int", to: "trivy" },
        { from: "trivy", to: "docker" },
      ],
      caption: "The CI pipeline, from the project’s .gitlab-ci.yml.",
      step: 3,
    },
    extra: { kind: "test-pyramid", step: 2 },
  },

  eventflow: {
    shots: [
      {
        src: "/projects/eventflow/calendar.webp",
        page: "the calendar",
        width: 1600,
        height: 753,
      },
      {
        src: "/projects/eventflow/index.webp",
        page: "the start page",
        width: 1600,
        height: 750,
      },
      {
        src: "/projects/eventflow/personal-calendar.webp",
        page: "the personal calendar",
        width: 1600,
        height: 752,
      },
      {
        src: "/projects/eventflow/create-event.webp",
        page: "the new event form",
        width: 1600,
        height: 753,
      },
      {
        src: "/projects/eventflow/inbox.webp",
        page: "the inbox",
        width: 1600,
        height: 753,
      },
      {
        src: "/projects/eventflow/reminders.webp",
        page: "the reminders",
        width: 1600,
        height: 755,
      },
    ],
    shotsStep: 1,
    leadCaption: "The calendar.",
    galleryCaption:
      "The start page, the personal calendar, the new event form, the inbox and the reminders.",
    diagram: {
      width: 1000,
      height: 450,
      nodes: [
        {
          id: "web",
          label: "Eventflow",
          sub: "ASP.NET MVC web app",
          x: 400,
          y: 10,
          w: 200,
          h: 56,
        },
        { id: "vm", label: "ViewModels", x: 40, y: 190, w: 180, h: 56 },
        { id: "app", label: "Application", x: 320, y: 190, w: 180, h: 56 },
        {
          id: "infra",
          label: "Infrastructure",
          sub: "data access",
          x: 600,
          y: 190,
          w: 180,
          h: 56,
        },
        { id: "dto", label: "DTOs", x: 180, y: 380, w: 180, h: 56 },
        {
          id: "dom",
          label: "Domain",
          sub: "references nothing",
          x: 460,
          y: 380,
          w: 180,
          h: 56,
        },
        {
          id: "sql",
          label: "SQL Server",
          sub: "via SqlClient",
          x: 800,
          y: 380,
          w: 180,
          h: 56,
          outside: true,
        },
      ],
      edges: [
        { from: "web", to: "vm" },
        { from: "web", to: "app" },
        { from: "web", to: "infra" },
        { from: "web", to: "dto", via: [200, 200] },
        { from: "web", to: "dom" },
        { from: "app", to: "dto" },
        { from: "app", to: "dom" },
        { from: "infra", to: "dto" },
        { from: "infra", to: "dom" },
        { from: "infra", to: "sql" },
      ],
      caption:
        "The solution’s projects and the references between them, read from their project files; an arrow means “uses”. The Domain, the DTOs and the ViewModels use nothing; the web app uses all the rest. The seventh project, Tests (MSTest and Moq), uses Application, Domain, DTOs and ViewModels; its arrows are left out so the drawing stays readable.",
      step: 2,
    },
  },

  runway: {
    shots: [
      {
        src: "/plates/runway.webp",
        page: "the live site",
        width: 960,
        height: 720,
        dark: true,
      },
    ],
    shotsStep: 1,
    leadCaption: "The live site.",
    diagram: {
      width: 1000,
      height: 380,
      nodes: [
        {
          id: "you",
          label: "Visitor",
          sub: "uploads a garment",
          x: 10,
          y: 22,
          w: 180,
          h: 56,
          outside: true,
        },
        {
          id: "web",
          label: "Next.js frontend",
          sub: "on Vercel",
          x: 280,
          y: 22,
          w: 180,
          h: 56,
        },
        {
          id: "api",
          label: "FastAPI backend",
          sub: "on Hugging Face",
          x: 560,
          y: 22,
          w: 180,
          h: 56,
        },
        {
          id: "clip",
          label: "CLIP check",
          sub: "a garment it knows?",
          x: 800,
          y: 150,
          w: 180,
          h: 56,
        },
        {
          id: "type",
          label: "Garment type",
          sub: "ResNet34",
          x: 540,
          y: 120,
          w: 170,
          h: 56,
        },
        {
          id: "style",
          label: "Style",
          sub: "MobileNetV3",
          x: 540,
          y: 220,
          w: 170,
          h: 56,
        },
        {
          id: "rec",
          label: "Recommender",
          sub: "style filter, CLIP ranking",
          x: 250,
          y: 170,
          w: 220,
          h: 56,
        },
        {
          id: "cat",
          label: "Catalogue",
          sub: "CLIP embeddings",
          x: 270,
          y: 310,
          w: 180,
          h: 56,
        },
        {
          id: "out",
          label: "Outfit suggestions",
          x: 10,
          y: 170,
          w: 180,
          h: 56,
        },
      ],
      edges: [
        { from: "you", to: "web" },
        { from: "web", to: "api" },
        { from: "api", to: "clip" },
        { from: "clip", to: "type" },
        { from: "clip", to: "style" },
        { from: "type", to: "rec" },
        { from: "style", to: "rec" },
        { from: "cat", to: "rec" },
        { from: "rec", to: "out" },
        { from: "out", to: "web" },
      ],
      caption:
        "From an uploaded photo to outfit suggestions: CLIP first checks the photo shows a garment it knows, two models name its type and style, and the recommender ranks matching pieces with CLIP.",
      step: 1,
    },
  },

  keenfinity: {
    diagram: {
      width: 1000,
      height: 260,
      nodes: [
        {
          id: "logs",
          label: "Log files",
          sub: "conference systems",
          x: 10,
          y: 20,
          w: 190,
          h: 56,
          outside: true,
        },
        {
          id: "mask",
          label: "Masking",
          sub: "identifiers hidden",
          x: 300,
          y: 20,
          w: 190,
          h: 56,
        },
        {
          id: "search",
          label: "Document search",
          sub: "ranked by product line, type, version",
          x: 590,
          y: 20,
          w: 300,
          h: 56,
        },
        {
          id: "llm",
          label: "External LLM",
          x: 720,
          y: 180,
          w: 200,
          h: 56,
          outside: true,
        },
        {
          id: "check",
          label: "Claim check",
          sub: "each claim cites a log line",
          x: 390,
          y: 180,
          w: 240,
          h: 56,
        },
        {
          id: "report",
          label: "Root-cause report",
          sub: "in plain English",
          x: 70,
          y: 180,
          w: 220,
          h: 56,
        },
      ],
      edges: [
        { from: "logs", to: "mask" },
        { from: "mask", to: "search" },
        { from: "search", to: "llm" },
        { from: "llm", to: "check" },
        { from: "check", to: "report" },
      ],
      caption:
        "From a log file to a report: identifiers are masked before anything reaches the external LLM, and every claim in its answer is checked in code against the log line it cites.",
      step: 1,
    },
  },

  "dropout-predictor": {
    diagram: {
      width: 1000,
      height: 110,
      nodes: [
        {
          id: "data",
          label: "Student data",
          x: 5,
          y: 25,
          w: 170,
          h: 56,
          outside: true,
        },
        {
          id: "drop",
          label: "Sensitive features",
          sub: "left out",
          x: 210,
          y: 25,
          w: 170,
          h: 56,
        },
        { id: "model", label: "Model", x: 415, y: 25, w: 170, h: 56 },
        { id: "cut", label: "Threshold 0.3", x: 620, y: 25, w: 170, h: 56 },
        { id: "risk", label: "At-risk students", x: 825, y: 25, w: 170, h: 56 },
      ],
      edges: [
        { from: "data", to: "drop" },
        { from: "drop", to: "model" },
        { from: "model", to: "cut" },
        { from: "cut", to: "risk" },
      ],
      caption:
        "The model never sees the sensitive features. A 0.3 decision threshold caught 91% of at-risk students.",
      step: 1,
    },
    extra: { kind: "dropout-numbers", step: 2 },
  },

  nanko: {
    diagram: {
      width: 1000,
      height: 200,
      nodes: [
        {
          id: "tests",
          label: "165 tests",
          sub: "run in CI",
          x: 20,
          y: 72,
          w: 180,
          h: 56,
        },
        {
          id: "app",
          label: "React Native app",
          sub: "Expo, TypeScript",
          x: 330,
          y: 72,
          w: 200,
          h: 56,
        },
        {
          id: "server",
          label: "Server",
          sub: "where paid chat must be locked",
          x: 680,
          y: 72,
          w: 300,
          h: 56,
          outside: true,
        },
      ],
      edges: [
        { from: "tests", to: "app" },
        { from: "app", to: "server" },
      ],
      caption:
        "Paid chat was locked only inside the app, not on the server; I found it and reported it.",
      step: 2,
    },
  },

  "sofft-dashboard": {
    diagram: {
      width: 1000,
      height: 260,
      nodes: [
        {
          id: "web",
          label: "React frontend",
          x: 260,
          y: 20,
          w: 190,
          h: 56,
          team: true,
        },
        {
          id: "api",
          label: "Spring Boot backend",
          x: 560,
          y: 20,
          w: 210,
          h: 56,
          team: true,
        },
        {
          id: "db",
          label: "MySQL",
          sub: "database",
          x: 850,
          y: 20,
          w: 140,
          h: 56,
          outside: true,
        },
        { id: "sales", label: "Sales page", x: 10, y: 180, w: 170, h: 56 },
        { id: "offers", label: "Offers page", x: 210, y: 180, w: 170, h: 56 },
        {
          id: "filters",
          label: "Overview filters",
          x: 410,
          y: 180,
          w: 170,
          h: 56,
        },
        { id: "geo", label: "GEO heatmap", x: 610, y: 180, w: 170, h: 56 },
      ],
      edges: [
        { from: "web", to: "api" },
        { from: "api", to: "db" },
        { from: "sales", to: "web", plain: true },
        { from: "offers", to: "web", plain: true },
        { from: "filters", to: "web", plain: true },
        { from: "geo", to: "web", plain: true },
      ],
      caption:
        "Scrum Master in a team of six. The four parts I built are drawn in pen.",
      step: 3,
    },
  },

  "blooms-and-bakes-boutique": {
    diagram: {
      width: 1000,
      height: 230,
      nodes: [
        {
          id: "web",
          label: "Web app",
          sub: "ASP.NET MVC, Identity",
          x: 10,
          y: 20,
          w: 210,
          h: 56,
        },
        { id: "core", label: "Core", x: 300, y: 20, w: 170, h: 56 },
        {
          id: "infra",
          label: "Infrastructure",
          sub: "Entity Framework Core",
          x: 550,
          y: 20,
          w: 210,
          h: 56,
        },
        {
          id: "sql",
          label: "SQL Server",
          x: 840,
          y: 20,
          w: 150,
          h: 56,
          outside: true,
        },
        {
          id: "tests",
          label: "Tests",
          sub: "NUnit",
          x: 300,
          y: 160,
          w: 170,
          h: 56,
        },
      ],
      edges: [
        { from: "web", to: "core" },
        { from: "core", to: "infra" },
        { from: "infra", to: "sql" },
        { from: "tests", to: "web" },
        { from: "tests", to: "core" },
        { from: "tests", to: "infra" },
      ],
      caption:
        "The solution’s four projects and the references between them, read from their project files.",
      step: 1,
    },
  },
};
