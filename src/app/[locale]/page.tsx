import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { AboutBentoSection } from "@/components/home/AboutBentoSection";
import { DirectContactBanner } from "@/components/home/DirectContactBanner";
import { EncyclopediaTeaserSection } from "@/components/home/EncyclopediaTeaserSection";
import { FeaturedParrotsSection } from "@/components/home/FeaturedParrotsSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesAndFeedSection } from "@/components/home/ServicesAndFeedSection";
import type { AppLocale } from "@/data/types";
import { routing } from "@/i18n/routing";
import { buildLocalizedPageMetadata } from "@/lib/seo";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale = (
    hasLocale(routing.locales, locale) ? locale : routing.defaultLocale
  ) as AppLocale;

  const t = await getTranslations({
    locale: activeLocale,
    namespace: "metadata",
  });

  return buildLocalizedPageMetadata({
    locale: activeLocale,
    pathname: "/",
    title: t("title"),
    description: t("description"),
  });
}

/**
 * Главная страница ParroVibe (`/[locale]`) — 6 кинематографичных секций в стиле Dark Jungle Editorial:
 * 01 / 06 — Layered Depth 2D Parallax Hero
 * 02 / 06 — About & Asymmetric Bento Trust Grid
 * 03 / 06 — Featured Parrots For Sale Showcase
 * 04 / 06 — Interactive Services & Signature House Feed Showcase
 * 05 / 06 — Parrot Encyclopedia Portals (Жако • Ара • Какаду)
 * 06 / 06 — Direct Contact CTA Banner (Telegram & Phone)
 */
export default async function LocaleHomePage({ params }: HomePageProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <main className="relative overflow-x-clip">
      <HeroSection />
      <AboutBentoSection />
      <FeaturedParrotsSection />
      <ServicesAndFeedSection />
      <EncyclopediaTeaserSection />
      <DirectContactBanner />
    </main>
  );
}
