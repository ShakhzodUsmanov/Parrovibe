import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ContactsPageClient } from "@/components/contacts/ContactsPageClient";
import type { AppLocale } from "@/data/types";
import { routing } from "@/i18n/routing";
import { buildLocalizedPageMetadata } from "@/lib/seo";

interface ContactsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ContactsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale = (
    hasLocale(routing.locales, locale) ? locale : routing.defaultLocale
  ) as AppLocale;

  const t = await getTranslations({
    locale: activeLocale,
    namespace: "contactsPage",
  });

  return buildLocalizedPageMetadata({
    locale: activeLocale,
    pathname: "/contacts",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function ContactsPage({ params }: ContactsPageProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return <ContactsPageClient />;
}
