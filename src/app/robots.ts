import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    // /draw is a local tool that returns 404 on the live site anyway.
    rules: { userAgent: "*", allow: "/", disallow: "/draw" },
    sitemap: "https://dimitarmalamski.com/sitemap.xml",
  };
}
