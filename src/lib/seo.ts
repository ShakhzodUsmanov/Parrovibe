import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site.config";
import type { AppLocale } from "@/data/types";

interface LocalizedPageSeoOptions {
  locale: AppLocale;
  /** Путь без префикса локали: `""` для главной или `"/parrots"`, `"/contacts"` и т.д. */
  pathname: string;
  title: string;
  description: string;
  /** Опциональная обложка страницы для превью в Telegram / WhatsApp / соцсетях */
  ogImage?: string;
}

const DEFAULT_OG_IMAGE = "/images/brand/og-cover.jpg";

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
  ogImage,
}: LocalizedPageSeoOptions): Metadata {
  const cleanPath = pathname === "/" ? "" : pathname;
  const localizedPath = `/${locale}${cleanPath}`;
  const fullUrl = `${SITE_CONFIG.brand.siteUrl}${localizedPath}`;
  const resolvedImage = ogImage && ogImage.trim().length > 0 ? ogImage : DEFAULT_OG_IMAGE;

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
      images: [
        {
          url: resolvedImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [resolvedImage],
    },
  };
}
