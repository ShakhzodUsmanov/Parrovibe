import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site.config";
import type { AppLocale } from "@/data/types";

interface LocalizedPageSeoOptions {
  locale: AppLocale;
  /** Путь без префикса локали: `""` для главной или `"/parrots"`, `"/contacts"` и т.д. */
  pathname: string;
  title: string;
  description: string;
}

const OG_LOCALE_MAP: Record<AppLocale, string> = {
  ru: "ru_UZ",
  uz: "uz_UZ",
  en: "en_US",
};

/**
 * Единый конструктор SEO-метаданных страниц `parrovibe.uz` для 3 языков (`ru`, `uz`, `en`)
 * с `canonical`, `alternates.languages` (`hreflang` + `x-default`), `openGraph` и `twitter`.
 */
export function buildLocalizedPageMetadata({
  locale,
  pathname,
  title,
  description,
}: LocalizedPageSeoOptions): Metadata {
  const cleanPath = pathname === "/" ? "" : pathname;
  const localizedPath = `/${locale}${cleanPath}`;
  const fullUrl = `${SITE_CONFIG.brand.siteUrl}${localizedPath}`;

  return {
    metadataBase: new URL(SITE_CONFIG.brand.siteUrl),
    title,
    description,
    alternates: {
      canonical: localizedPath,
      languages: {
        ru: `/ru${cleanPath}`,
        uz: `/uz${cleanPath}`,
        en: `/en${cleanPath}`,
        "x-default": `/ru${cleanPath}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.brand.name,
      title,
      description,
      url: fullUrl,
      locale: OG_LOCALE_MAP[locale],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
