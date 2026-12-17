"use client";

import { ArrowUp, ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { InstagramIcon, TelegramIcon } from "@/components/icons/SocialIcons";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  buildTelegramLink,
  getGeneralTelegramMessage,
  SITE_CONFIG,
} from "@/data/site.config";
import { SPECIES_GUIDES } from "@/data/species-guide";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";

/**
 * Журнальный Footer ParroVibe с прямыми контактами, навигацией по разделам и видам,
 * а также массивной полноширинной типографикой `PARROVIBE` в нижней части.
 */
export function Footer() {
  const locale = useLocale() as AppLocale;
  const tNav = useTranslations("nav");
  const tFooter = useTranslations("footer");
  const tCta = useTranslations("cta");
  const { scrollToTop } = useSmoothScroll();

  const telegramHref = buildTelegramLink(getGeneralTelegramMessage(locale));
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 overflow-hidden border-t border-subtle bg-[#050E0A] pt-16 md:pt-24">
      {/* Тонкий верхний изумрудный блик */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-plumage-botanical/30 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 xl:px-14">
        {/* Основная асимметричная журнальная сетка */}
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-12 md:gap-8">
          {/* Колонка бренда и прямой записи в Telegram */}
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="inline-block">
              <BrandLogo
                size="lg"
                showDescriptor
                descriptorText="TASHKENT • PARROVIBE.UZ"
              />
            </Link>

            <p className="max-w-md text-sm md:text-base leading-relaxed text-ink-secondary">
              {tFooter("editorialNote")}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton
                variant="primary"
                size="md"
                externalHref={telegramHref}
              >
                <TelegramIcon className="h-4 w-4" />
                <span>{tCta("writeTelegram")}</span>
              </MagneticButton>

              <MagneticButton
                variant="glass"
                size="md"
                externalHref={SITE_CONFIG.contacts.phoneHref}
              >
                <Phone className="h-4 w-4 text-plumage-botanical" />
                <span className="font-mono text-xs sm:text-sm">
                  {SITE_CONFIG.contacts.phoneDisplay}
                </span>
              </MagneticButton>
            </div>
          </div>

          {/* Колонка разделов сайта */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="editorial-eyebrow text-plumage-botanical">
              {tFooter("navigationTitle")}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.navigation.map((item) => {
                const label =
                  item.key === "guide"
                    ? tNav("guideFull")
                    : item.key === "services"
                      ? tNav("servicesFull")
                      : tNav(item.key);

                return (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className="text-ink-secondary transition-colors hover:text-ink-primary"
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Колонка Энциклопедии видов */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="editorial-eyebrow text-plumage-turquoise">
              {tFooter("speciesTitle")}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SPECIES_GUIDES.map((species) => (
                <li key={species.id}>
                  <Link
                    href={`/guide/${species.slug}`}
                    className="group inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink-primary"
                  >
                    <span>{species.name[locale]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Колонка контактов и локации в Ташкенте */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="editorial-eyebrow text-plumage-coral">
              {tFooter("contactsTitle")}
            </h2>

            <ul className="space-y-3.5 text-sm text-ink-secondary">
              <li>
                <a
                  href={SITE_CONFIG.contacts.phoneHref}
                  className="inline-flex items-center gap-2.5 font-mono text-ink-primary transition-colors hover:text-plumage-botanical"
                >
                  <Phone className="h-4 w-4 shrink-0 text-plumage-botanical" />
                  <span>{SITE_CONFIG.contacts.phoneDisplay}</span>
                </a>
              </li>

              <li>
                <a
                  href={telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-ink-primary"
                >
                  <TelegramIcon className="h-4 w-4 shrink-0 text-plumage-coral" />
                  <span className="font-mono">
                    {SITE_CONFIG.contacts.telegramHandle}
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={SITE_CONFIG.contacts.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-ink-primary"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0 text-plumage-turquoise" />
                  <span className="font-mono">
                    {SITE_CONFIG.contacts.instagramHandle}
                  </span>
                </a>
              </li>

              <li className="flex items-start gap-2.5 pt-1">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" />
                <span>{SITE_CONFIG.location.addressLine[locale]}</span>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" />
                <span>{SITE_CONFIG.location.workingHours[locale]}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Массивная журнальная типографика PARROVIBE во всю ширину без обрезки на любых экранах */}
        <div
          aria-hidden="true"
          className="@container select-none overflow-hidden border-t border-subtle pt-6 pb-2 md:pt-8"
        >
          <p className="editorial-hero-word w-full whitespace-nowrap text-center text-[11.2cqw] leading-[0.95] bg-gradient-to-b from-white/[0.18] via-plumage-botanical/[0.11] to-transparent bg-clip-text text-transparent">
            PARROVIBE
          </p>
        </div>

        {/* Нижняя строка копирайта и кнопки возврата наверх */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-subtle py-6 pb-20 xl:pb-6 text-xs text-ink-muted">
          <p className="font-mono">
            © {currentYear} {SITE_CONFIG.brand.name} ({SITE_CONFIG.brand.domain}
            ). {tFooter("rights")}
          </p>

          <div className="flex items-center gap-6">
            <span className="hidden sm:inline font-mono">
              {tFooter("madeInTashkent")}
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-ink-secondary transition-colors hover:text-plumage-botanical"
            >
              <span>{tFooter("backToTop")}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
