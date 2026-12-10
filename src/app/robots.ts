import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // /draw is a local tool that returns 404 on the live site anyway.
    rules: { userAgent: "*", allow: "/", disallow: "/draw" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
