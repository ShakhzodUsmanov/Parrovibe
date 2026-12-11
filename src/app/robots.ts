import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site.config";

/**
 * Правила индексации `https://parrovibe.uz/robots.txt` для поисковых систем.
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_CONFIG.brand.siteUrl;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
