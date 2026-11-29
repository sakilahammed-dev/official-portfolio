import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/inbox"],
    },
    sitemap: "https://ai.sakilahammed.workers.dev/sitemap.xml",
  };
}
