import type { ParrotListing } from "@/data/parrots";
import { SITE_CONFIG } from "@/data/site.config";
import type { AppLocale } from "@/data/types";

/**
 * Микроразметка Schema.org `PetStore` / `LocalBusiness` для поисковых систем.
 * Содержит официальный домен `parrovibe.uz`, телефон `+998935582000`, ссылки на Telegram и Instagram,
 * координаты и режим работы в Ташкенте.
 */
export function LocalBusinessJsonLd({ locale }: { locale: AppLocale }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["PetStore", "LocalBusiness"],
    "@id": `${SITE_CONFIG.brand.siteUrl}/#organization`,
    name: SITE_CONFIG.brand.name,
    url: `${SITE_CONFIG.brand.siteUrl}/${locale}`,
    description: SITE_CONFIG.brand.description[locale],
    telephone: SITE_CONFIG.contacts.phoneRaw,
    sameAs: [
      SITE_CONFIG.contacts.telegramUrl,
      SITE_CONFIG.contacts.instagramUrl,
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tashkent",
      addressCountry: "UZ",
      streetAddress: SITE_CONFIG.location.addressLine[locale],
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.location.coordinates.lat,
      longitude: SITE_CONFIG.location.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * Микроразметка Schema.org `Product` с открытой ценой для детальной карточки попугая (`/parrots/[slug]`).
 */
export function ParrotProductJsonLd({
  parrot,
  locale,
}: {
  parrot: ParrotListing;
  locale: AppLocale;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: parrot.name[locale],
    description: parrot.shortDescription[locale],
    sku: parrot.ringNumber,
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.brand.name,
    },
    offers: {
      "@type": "Offer",
      url: `${SITE_CONFIG.brand.siteUrl}/${locale}/parrots/${parrot.slug}`,
      priceCurrency: parrot.currency,
      price: parrot.price,
      availability:
        parrot.status === "available"
          ? "https://schema.org/InStock"
          : "https://schema.org/LimitedAvailability",
      seller: {
        "@type": "Organization",
        name: SITE_CONFIG.brand.name,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
