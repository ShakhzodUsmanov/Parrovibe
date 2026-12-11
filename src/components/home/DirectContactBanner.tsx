"use client";

import { Clock, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";
import {
  buildTelegramLink,
  getGeneralTelegramMessage,
  SITE_CONFIG,
} from "@/data/site.config";
import type { AppLocale } from "@/data/types";

/**
 * SECTION 06 / 06 — DIRECT CONTACT CTA BANNER
 * Лаконичный атмосферный финальный блок прямой конверсии без форм, попапов и корзины:
 * прямой переход в Telegram (`@shakhzod_0811`) и звонок (`+998 93 558 20 00`).
 */
export function DirectContactBanner() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("home.contactBanner");
  const tCta = useTranslations("cta");

  const telegramHref = buildTelegramLink(getGeneralTelegramMessage(locale));

  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 xl:px-14">
        <div className="relative isolate overflow-hidden rounded-[2.25rem] border border-strong bg-gradient-to-br from-[#122E22] via-[#0B1D16] to-[#06110D] px-6 py-14 shadow-bento sm:px-12 sm:py-20 lg:px-16">
          {/* Декоративные тропические световые пятна */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-plumage-coral/16 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-plumage-botanical/14 blur-3xl"
          />

          {/* Тонкий контурный силуэт тропического листа справа */}
          <svg
            viewBox="0 0 320 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 opacity-[0.08]"
          >
            <path
              d="M298 28C168 68 74 162 24 294C148 258 246 168 298 28Z"
              fill="#4ADE80"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-plumage-coral">
                {t("index")}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-8 bg-plumage-coral/40"
              />
              <span className="editorial-eyebrow text-plumage-botanical">
                {t("eyebrow")}
              </span>
            </div>

            <RevealText
              as="h2"
              text={t("title")}
              mode="words"
              className="editorial-h2 text-ink-primary"
            />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base md:text-lg">
              {t("subtitle")}
            </p>

            {/* Главные кнопки прямой связи: Telegram + Звонок */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton
                variant="primary"
                size="lg"
                externalHref={telegramHref}
              >
                <TelegramIcon className="h-4 w-4" />
                <span>
                  {tCta("writeTelegram")} ({SITE_CONFIG.contacts.telegramHandle})
                </span>
              </MagneticButton>

              <MagneticButton
                variant="glass"
                size="lg"
                externalHref={SITE_CONFIG.contacts.phoneHref}
              >
                <Phone className="h-4 w-4 text-plumage-botanical" />
                <span className="font-mono text-sm sm:text-base">
                  {SITE_CONFIG.contacts.phoneDisplay}
                </span>
              </MagneticButton>
            </div>

            <div className="mt-7 inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
              <Clock className="h-3.5 w-3.5 text-plumage-botanical" />
              <span>{t("appointmentNote")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
