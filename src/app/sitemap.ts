import type { MetadataRoute } from "next";
import { CAIQUE_VARIETIES } from "@/data/caique-varieties";
import { COCKATOO_VARIETIES } from "@/data/cockatoo-varieties";
import { JACO_VARIETIES } from "@/data/jaco-varieties";
import { MACAW_VARIETIES } from "@/data/macaw-varieties";
import { PARROT_LISTINGS } from "@/data/parrots";
import { SITE_CONFIG } from "@/data/site.config";
import { SPECIES_GUIDES } from "@/data/species-guide";
import { SUPPORTED_LOCALES } from "@/data/types";

/**
 * Автоматическая карта сайта `https://parrovibe.uz/sitemap.xml`.
 * Включает все 3 локали (`ru`, `uz`, `en`), все карточки попугаев из `parrots.ts`
 * и все страницы видов из `species-guide.ts` с полной `hreflang` связкой.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.brand.siteUrl;
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/parrots", priority: 0.95, changeFrequency: "daily" },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" },
    { path: "/guide", priority: 0.88, changeFrequency: "weekly" },
    { path: "/contacts", priority: 0.82, changeFrequency: "monthly" },
  ];

  const parrotRoutes = PARROT_LISTINGS.map((parrot) => ({
    path: `/parrots/${parrot.slug}`,
    priority: 0.86,
    changeFrequency: "daily" as const,
  }));

  const guideRoutes = SPECIES_GUIDES.map((guide) => ({
    path: `/guide/${guide.slug}`,
    priority: 0.85,
    changeFrequency: "monthly" as const,
  }));

  const jacoVarietyRoutes = JACO_VARIETIES.map((variety) => ({
    path: `/guide/jaco/${variety.slug}`,
    priority: 0.84,
    changeFrequency: "monthly" as const,
  }));

  const macawVarietyRoutes = MACAW_VARIETIES.map((variety) => ({
    path: `/guide/ara/${variety.slug}`,
    priority: 0.84,
    changeFrequency: "monthly" as const,
  }));

  const cockatooVarietyRoutes = COCKATOO_VARIETIES.map((variety) => ({
    path: `/guide/cockatoo/${variety.slug}`,
    priority: 0.84,
    changeFrequency: "monthly" as const,
  }));

  const caiqueVarietyRoutes = CAIQUE_VARIETIES.map((variety) => ({
    path: `/guide/caique/${variety.slug}`,
    priority: 0.84,
    changeFrequency: "monthly" as const,
  }));

  const allRouteSpecs = [
    ...staticRoutes,
    ...parrotRoutes,
    ...guideRoutes,
    ...jacoVarietyRoutes,
    ...macawVarietyRoutes,
    ...cockatooVarietyRoutes,
    ...caiqueVarietyRoutes,
  ];

  return allRouteSpecs.flatMap((route) => {
    const languagesMap = {
      ru: `${baseUrl}/ru${route.path}`,
      uz: `${baseUrl}/uz${route.path}`,
      en: `${baseUrl}/en${route.path}`,
      "x-default": `${baseUrl}/ru${route.path}`,
    };

    return SUPPORTED_LOCALES.map((locale) => ({
      url: `${baseUrl}/${locale}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: languagesMap,
      },
    }));
  });
}
