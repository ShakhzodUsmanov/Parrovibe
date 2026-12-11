import { defineRouting } from "next-intl/routing";

/**
 * Конфигурация мультиязычного роутинга ParroVibe:
 * - `/ru` — Русский (по умолчанию)
 * - `/uz` — Узбекский (латиница)
 * - `/en` — Английский
 */
export const routing = defineRouting({
  locales: ["ru", "uz", "en"],
  defaultLocale: "ru",
  localePrefix: "always",
  localeDetection: false,
});

export type RoutingLocale = (typeof routing.locales)[number];
