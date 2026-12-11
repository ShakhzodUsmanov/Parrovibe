import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { HouseFeedShowcaseSection } from "@/components/services/HouseFeedShowcaseSection";
import { ServicesFaqSection } from "@/components/services/ServicesFaqSection";
import { ServicesShowcaseClient } from "@/components/services/ServicesShowcaseClient";
import type { AppLocale } from "@/data/types";
import { routing } from "@/i18n/routing";
import { buildLocalizedPageMetadata } from "@/lib/seo";

interface ServicesPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ServicesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale = (
    hasLocale(routing.locales, locale) ? locale : routing.defaultLocale
  ) as AppLocale;

  const t = await getTranslations({
    locale: activeLocale,
    namespace: "servicesPage",
  });

  return buildLocalizedPageMetadata({
    locale: activeLocale,
    pathname: "/services",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

/**
 * Страница «Наши услуги и Собственный корм» (`/[locale]/services`):
 * 1. Hero с философией ухода без стресса + sticky якорная панель по всем 5 услугам и корму.
 * 2. 5 подробных разворотов услуг с градацией открытых цен по размеру попугая и записью в Telegram.
 * 3. Флагманская Bento-витрина корма собственного производства ParroVibe (`#house-feed`).
 * 4. Аккордеон FAQ по грумингу, отелю-передержке и доставке корма (`#services-faq`).
 */
export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <main className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8 md:pt-36 xl:px-14">
      <ServicesShowcaseClient />
      <HouseFeedShowcaseSection />
      <ServicesFaqSection />
    </main>
  );
}
