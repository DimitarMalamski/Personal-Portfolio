import type { MetadataRoute } from "next";
import { numberedProjects } from "@/data/projects";

const SITE = "https://dimitarmalamski.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const proofs = numberedProjects.map((p) => ({
    url: `${SITE}/proofs/${p.slug}`,
    priority: 0.7,
  }));
  return [
    { url: SITE, priority: 1 },
    ...proofs,
    { url: `${SITE}/how-its-made`, priority: 0.5 },
  ];
}
