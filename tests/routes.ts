import { numberedProjects } from "../src/data/projects";

/*
 * Every page of the site. Proof pages come from the project data, so a new
 * theorem is checked automatically.
 */

export type Route = { name: string; path: string };

export const ROUTES: Route[] = [
  { name: "home", path: "/" },
  ...numberedProjects
    .filter((p) => p.kind === "Theorem")
    .map((p) => ({ name: `proof-${p.slug}`, path: `/proofs/${p.slug}` })),
  { name: "system", path: "/system" },
];

export const THEMES = ["light", "dark"] as const;
