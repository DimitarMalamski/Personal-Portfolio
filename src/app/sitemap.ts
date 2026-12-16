import type { MetadataRoute } from "next";
import { numberedProjects } from "@/data/projects";
import { SITE_URL } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const proofs = numberedProjects.map((p) => ({
    url: `${SITE_URL}/proofs/${p.slug}`,
    priority: 0.7,
  }));
  return [
    { url: SITE_URL, priority: 1 },
    ...proofs,
    { url: `${SITE_URL}/how-its-made`, priority: 0.5 },
  ];
}
