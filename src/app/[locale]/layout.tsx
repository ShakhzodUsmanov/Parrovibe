import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ConversionTracker } from "@/components/analytics/ConversionTracker";
import { YandexMetrika } from "@/components/analytics/YandexMetrika";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { LocalBusinessJsonLd } from "@/components/seo/JsonLd";
import { FloatingContactRail } from "@/components/ui/FloatingContactRail";
import { TropicalAmbientBackdrop } from "@/components/ui/TropicalAmbientBackdrop";
import { SITE_CONFIG } from "@/data/site.config";
import { routing } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export const viewport: Viewport = {
  themeColor: "#06110D",
  colorScheme: "dark",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;

  const t = await getTranslations({
    locale: activeLocale,
    namespace: "metadata",
  });

  return {
    metadataBase: new URL(SITE_CONFIG.brand.siteUrl),
    title: {
      default: t("title"),
      template: `%s — ${SITE_CONFIG.brand.name}`,
    },
    description: t("description"),
    alternates: {
      canonical: `/${activeLocale}`,
      languages: {
        ru: "/ru",
        uz: "/uz",
        en: "/en",
        "x-default": "/ru",
      },
    },
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      title: t("title"),
      description: t("description"),
      url: `${SITE_CONFIG.brand.siteUrl}/${activeLocale}`,
      locale:
        activeLocale === "ru"
          ? "ru_UZ"
          : activeLocale === "uz"
            ? "uz_UZ"
            : "en_US",
      images: [
        {
          url: "/images/brand/og-cover.jpg",
          width: 1200,
          height: 630,
          alt: t("title"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["/images/brand/og-cover.jpg"],
    },
    verification: {
      google:
        process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
        "EIumIYdTrJe_ubU3AOuaUK9vv_i8T-VS5kvQwgREGdg",
      yandex:
        process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || "0949d666781ed8b5",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={fontVariables}>
      <body className="min-h-dvh bg-jungle-canvas text-ink-primary font-sans antialiased">
        <LocalBusinessJsonLd locale={locale as "ru" | "uz" | "en"} />
        <div className="jungle-grain-overlay" aria-hidden="true" />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <SmoothScrollProvider>
            <TropicalAmbientBackdrop />
            <Header />
            <FloatingContactRail />
            <div className="relative z-10 flex min-h-dvh flex-col">
              <div className="flex-1">{children}</div>
              <Footer />
            </div>
          </SmoothScrollProvider>
        </NextIntlClientProvider>
        <ConversionTracker />
        <YandexMetrika />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
