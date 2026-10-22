/*
 * Personal facts, all from the verified list in the redesign brief.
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
 * figure. Their ids are what projects list in `uses`.
 */
export const axioms = [
  {
    id: "math-school",
    number: "A.1",
    label: "Mathematics high school",
    short: "Math school",
    detail: "“Academic Sergey Pavlovich Korolyov”, Blagoevgrad, 2019 – 2024",
  },
  {
    id: "softuni",
    number: "A.2",
    label: "SoftUni",
    short: "SoftUni",
    detail:
      "Started alongside high school in 2021. Excellent 6.00 / 6.00.",
  },
  {
    id: "fontys",
    number: "A.3",
    label: "Fontys ICT",
    short: "Fontys",
    detail: "Bachelor of ICT in Eindhoven since September 2024.",
  },
];

export const corollary = {
  graduation: "Bachelor of ICT at Fontys, expected June 2028",
  next: "a master’s at TU Delft in embedded systems or computer science",
  /** What the corollary builds on, for the §2 graph (DRAFT, like `uses`). */
  uses: ["keenfinity"],
};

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
