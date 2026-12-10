import { numberedProjects } from "../src/data/projects";

/*
 * Every page of the site. Project pages (theorems and lemmas) come from the
 * project data, so a new project is checked automatically.
 */

export type Route = { name: string; path: string };

export const ROUTES: Route[] = [
  { name: "home", path: "/" },
  ...numberedProjects.map((p) => ({
    name: `proof-${p.slug}`,
    path: `/proofs/${p.slug}`,
  })),
  { name: "system", path: "/system" },
  { name: "how-its-made", path: "/how-its-made" },
];

export const THEMES = ["light", "dark"] as const;
