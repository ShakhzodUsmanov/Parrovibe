"use client";

import { ArrowUpRight, HeartHandshake, ShieldCheck, Sprout } from "lucide-react";
import { useTranslations } from "next-intl";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RevealText } from "@/components/ui/RevealText";
import { Link } from "@/i18n/navigation";

/**
 * SECTION 02 / 06 — ABOUT & ASYMMETRIC BENTO TRUST GRID
 * Журнальная подача философии ParroVibe без шаблонных «3 иконок в ряд»:
 * - Крупный двухцветный заголовок.
 * - Асимметричная 12-колоночная Bento-сетка из 5 карточек разного масштаба и фактуры,
 *   включая один дозированный светлый журнальный акцент `#F2F4F0` (`editorial-light-block`).
 */
export function AboutBentoSection() {
  const t = useTranslations("home.about");

  return (
    <section className="relative py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 xl:px-14">
        {/* Верхняя журнальная шапка секции */}
        <div className="mb-12 grid grid-cols-1 items-end gap-6 md:mb-16 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <div className="inline-flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-plumage-botanical">
                {t("index")}
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-plumage-botanical/40" />
              <span className="editorial-eyebrow">{t("eyebrow")}</span>
            </div>
          </div>

          <div className="lg:col-span-9">
            <RevealText
              as="h2"
              text={`${t("titleLead")} ${t("titleAccent")}`}
              mode="words"
              className="editorial-h2 text-ink-primary"
            />
          </div>
        </div>

        {/* Асимметричная Bento-сетка из 5 разномасштабных блоков */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
          {/* БЛОК 1 (7 колонок): Манифест питомника + 3 моноширинные опоры */}
          <article className="bento-surface flex flex-col justify-between rounded-3xl p-7 sm:p-9 md:col-span-6 lg:col-span-7">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-plumage-botanical/25 bg-plumage-botanical/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-plumage-botanical">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>ParroVibe Sanctuary Standard</span>
              </span>

              <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-ink-primary sm:text-2xl md:text-[1.7rem]">
                {t("manifestoTitle")}
              </h3>

              <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                {t("manifestoBody")}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-subtle pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-2xl font-semibold text-plumage-botanical sm:text-3xl">
                  {t("stat1Value")}
                </p>
                <p className="mt-1 text-xs leading-snug text-ink-secondary">
                  {t("stat1Label")}
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-plumage-coral sm:text-3xl">
                  {t("stat2Value")}
                </p>
                <p className="mt-1 text-xs leading-snug text-ink-secondary">
                  {t("stat2Label")}
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-plumage-turquoise sm:text-3xl">
                  {t("stat3Value")}
                </p>
                <p className="mt-1 text-xs leading-snug text-ink-secondary">
                  {t("stat3Label")}
                </p>
              </div>
            </div>
          </article>

          {/* БЛОК 2 (5 колонок): Атмосферный медиа-кадр питомника */}
          <div className="md:col-span-6 lg:col-span-5">
            <MediaFrame
              src="/images/hero/sanctuary-bento.jpg"
              alt={t("visualAlt")}
              aspectRatio="4:5"
              formatHint="4:5 атмосферный кадр ручного птенца или тропической студии (1200×1500 px)"
              accent="botanical"
              className="h-full min-h-[320px] lg:aspect-auto"
            >
              <div className="pointer-events-none flex h-full items-end p-5">
                <span className="glass-deep rounded-2xl px-4 py-2.5 text-xs leading-snug text-ink-secondary">
                  {t("visualCaption")}
                </span>
              </div>
            </MediaFrame>
          </div>

          {/* БЛОК 3 (4 колонки): Собственное производство корма */}
          <article className="bento-surface flex flex-col justify-between rounded-3xl p-7 md:col-span-3 lg:col-span-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-widest text-plumage-botanical">
                  {t("feedCardTag")}
                </span>
                <Sprout className="h-5 w-5 text-plumage-botanical" />
              </div>

              <h3 className="editorial-h3 text-ink-primary">
                {t("feedCardTitle")}
              </h3>

              <p className="text-sm leading-relaxed text-ink-secondary">
                {t("feedCardBody")}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-subtle flex items-center justify-between">
              <span className="font-mono text-xs text-ink-muted">
                Daily • Nut & Fruit • Sprout
              </span>
              <Link
                href="/services"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-subtle text-ink-primary transition-colors hover:border-plumage-botanical hover:text-plumage-botanical"
                aria-label={t("feedCardTitle")}
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>

          {/* БЛОК 4 (4 колонки): Дозированный контрастный журнальный блок (#F2F4F0 с текстом #091712) */}
          <article className="editorial-light-block flex flex-col justify-between rounded-3xl p-7 shadow-bento md:col-span-3 lg:col-span-4">
            <div className="space-y-3">
              <span className="inline-block rounded-full bg-[#091712]/8 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#091712]">
                {t("editorialCardTag")}
              </span>

              <h3 className="editorial-h3 text-[#091712]">
                {t("editorialCardTitle")}
              </h3>

              <p className="text-sm leading-relaxed text-[#091712]/78">
                {t("editorialCardBody")}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#091712]/12 pt-4">
              <span className="font-mono text-xs font-semibold text-[#FF4D2E]">
                SPA • GROOMING • HOTEL
              </span>
              <Link
                href="/services"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#091712] text-[#F4F7F5] transition-transform duration-300 hover:scale-105"
                aria-label={t("editorialCardTitle")}
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>

          {/* БЛОК 5 (4 колонки): Сопровождение владельца после покупки */}
          <article className="bento-surface flex flex-col justify-between rounded-3xl p-7 md:col-span-6 lg:col-span-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-widest text-plumage-turquoise">
                  {t("supportCardTag")}
                </span>
                <HeartHandshake className="h-5 w-5 text-plumage-turquoise" />
              </div>

              <h3 className="editorial-h3 text-ink-primary">
                {t("supportCardTitle")}
              </h3>

              <p className="text-sm leading-relaxed text-ink-secondary">
                {t("supportCardBody")}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-subtle pt-4">
              <span className="font-mono text-xs text-ink-muted">
                UV-B • AVIARY • DIET
              </span>
              <Link
                href="/guide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-subtle text-ink-primary transition-colors hover:border-plumage-turquoise hover:text-plumage-turquoise"
                aria-label={t("supportCardTitle")}
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
