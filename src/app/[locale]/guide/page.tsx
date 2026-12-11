import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { GuideHubClient } from "@/components/guide/GuideHubClient";
import type { AppLocale } from "@/data/types";
import { routing } from "@/i18n/routing";
import { buildLocalizedPageMetadata } from "@/lib/seo";

interface GuideHubPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: GuideHubPageProps): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale = (
    hasLocale(routing.locales, locale) ? locale : routing.defaultLocale
  ) as AppLocale;

  const t = await getTranslations({
    locale: activeLocale,
    namespace: "guideHub",
  });

  return buildLocalizedPageMetadata({
    locale: activeLocale,
    pathname: "/guide",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function GuideHubPage({ params }: GuideHubPageProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return <GuideHubClient />;
}
