"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Phone,
  ShieldCheck,
  Sparkles,
  Sprout,
  Video,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RevealText } from "@/components/ui/RevealText";
import {
  buildServiceBookingLink,
  STUDIO_SERVICES,
  type AvianService,
  type ServiceSizePriceTier,
} from "@/data/services";
import { SITE_CONFIG } from "@/data/site.config";
import type { AppLocale } from "@/data/types";
import { cn, formatPrice } from "@/lib/utils";

/**
 * Детальный журнальный разворот одной услуги студии ParroVibe
 * с открытой таблицей тарифов по размеру попугая и прямой записью в Telegram.
 */
function DetailedServiceSpread({
  service,
  index,
  locale,
}: {
  service: AvianService;
  index: number;
  locale: AppLocale;
}) {
  const t = useTranslations("servicesPage");
  const isReversed = index % 2 === 1;
  const isBoarding = service.category === "boarding";

  // По умолчанию выбрана средняя колонка («Крупные попугаи» — Жако / Какаду / Амазон)
  const defaultTier =
    service.sizeTiers.find((tier) => tier.id === "large") ??
    service.sizeTiers[0];
  const [selectedTierId, setSelectedTierId] = useState<
    ServiceSizePriceTier["id"]
  >(defaultTier.id);

  const activeTier =
    service.sizeTiers.find((tier) => tier.id === selectedTierId) ?? defaultTier;

  const telegramBookingHref = buildServiceBookingLink(
    service,
    locale,
    activeTier
  );

  return (
    <article
      id={service.slug}
      className={cn(
        "scroll-mt-36 rounded-[2.25rem] border p-6 shadow-bento sm:p-9 lg:p-11",
        isBoarding
          ? "border-plumage-turquoise/35 bg-gradient-to-br from-[#0F2B26] via-[#0B1D16] to-[#06110D]"
          : service.isSignature
            ? "border-plumage-coral/35 bg-gradient-to-br from-[#192B21] via-[#0E221A] to-[#07140F]"
            : "bento-surface"
      )}
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 xl:gap-12">
        {/* Визуальная колонка MediaFrame (чередуется слева/справа для журнального ритма) */}
        <div
          className={cn(
            "lg:col-span-5",
            isReversed ? "lg:order-2" : "lg:order-1"
          )}
        >
          <MediaFrame
            src={service.image.src}
            alt={service.image.alt[locale]}
            aspectRatio={
              service.image.aspectRatio === "16:9" ? "4:5" : "4:5"
            }
            formatHint={service.image.formatHint}
            accent={
              isBoarding
                ? "turquoise"
                : service.isSignature
                  ? "coral"
                  : "botanical"
            }
            badge={`${service.orderNumber} / 0${STUDIO_SERVICES.length}`}
            className="rounded-3xl"
          />
        </div>

        {/* Информационная и конверсионная колонка */}
        <div
          className={cn(
            "lg:col-span-7 space-y-6",
            isReversed ? "lg:order-1" : "lg:order-2"
          )}
        >
          {/* Верхняя мета-строка: Номер, Длительность, Signature-бейдж */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-subtle bg-jungle-canvas/70 px-3.5 py-1 font-mono text-xs font-semibold text-plumage-botanical">
              {service.orderNumber}
            </span>

            <span className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs text-ink-secondary">
              <Clock className="h-3.5 w-3.5 text-plumage-turquoise" />
              <span>{service.duration[locale]}</span>
            </span>

            {service.isSignature ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-plumage-coral/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-plumage-coral">
                <Sparkles className="h-3 w-3" />
                <span>ParroVibe Signature</span>
              </span>
            ) : null}
          </div>

          {/* Заголовок и описание */}
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink-primary sm:text-3xl">
              {service.title[locale]}
            </h2>
            <p className="font-medium text-sm sm:text-base text-ink-primary/90">
              {service.subtitle[locale]}
            </p>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {service.description[locale]}
            </p>
          </div>

          {/* Открытая градация цен по размеру птицы */}
          <div className="rounded-3xl border border-subtle bg-jungle-canvas/75 p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                {t("tierSelectHint")}
              </span>
              <span className="editorial-price text-xl sm:text-2xl text-plumage-botanical">
                {formatPrice(activeTier.price, service.currency, locale)}{" "}
                <span className="font-sans text-xs font-normal text-ink-muted">
                  / {service.priceUnit[locale]}
                </span>
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {service.sizeTiers.map((tier) => {
                const isSelected = tier.id === activeTier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "rounded-2xl border p-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plumage-botanical",
                      isSelected
                        ? "border-plumage-botanical/60 bg-plumage-botanical/12 shadow-botanical-glow"
                        : "border-subtle bg-jungle-surface/65 hover:border-strong"
                    )}
                  >
                    <span className="block font-display text-xs font-bold text-ink-primary">
                      {tier.label[locale]}
                    </span>
                    <span className="mt-0.5 block line-clamp-1 font-mono text-[10px] text-ink-muted">
                      {tier.examples[locale]}
                    </span>
                    <span
                      className={cn(
                        "editorial-price mt-2 block text-sm",
                        isSelected
                          ? "text-plumage-botanical"
                          : "text-ink-primary"
                      )}
                    >
                      {formatPrice(tier.price, service.currency, locale)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Особый акцент для Отеля-передержки: Условия, Питание, Видеоотчеты в Telegram */}
          {service.specialHighlights && service.specialHighlights.length > 0 ? (
            <div className="space-y-3">
              <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-plumage-turquoise">
                <Video className="h-4 w-4" />
                <span>{t("boardingPerksHeading")}</span>
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {service.specialHighlights.map((perk, perkIdx) => (
                  <div
                    key={perkIdx}
                    className="rounded-2xl border border-plumage-turquoise/25 bg-plumage-turquoise/[0.06] p-4 space-y-1.5"
                  >
                    <p className="font-display text-xs sm:text-sm font-bold text-ink-primary">
                      {perk.title[locale]}
                    </p>
                    <p className="text-xs leading-relaxed text-ink-secondary">
                      {perk.detail[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Двухколоночный блок: Как проходит процедура + Показания */}
          <div className="grid grid-cols-1 gap-5 pt-1 md:grid-cols-2">
            <div className="space-y-2.5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-plumage-botanical">
                {t("processHeading")}
              </h3>
              <ol className="space-y-2 text-xs sm:text-sm leading-relaxed text-ink-primary/90">
                {service.processSteps.map((step, sIdx) => (
                  <li key={sIdx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-mono text-[11px] font-semibold text-plumage-botanical">
                      0{sIdx + 1}
                    </span>
                    <span>{step[locale]}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                {t("indicationsHeading")}
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm leading-relaxed text-ink-secondary">
                {service.indications.map((ind, iIdx) => (
                  <li key={iIdx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-plumage-coral" />
                    <span>{ind[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Конверсионные кнопки: Записаться в Telegram + Позвонить */}
          <div className="flex flex-wrap items-center gap-3.5 border-t border-subtle pt-5">
            <a
              href={telegramBookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2.5 rounded-full bg-plumage-coral px-7 py-3.5 text-sm font-semibold text-ink-primary shadow-coral-glow transition-colors duration-300 hover:bg-plumage-coral-hover"
            >
              <TelegramIcon className="h-4 w-4 shrink-0" />
              <span>{t("bookServiceCta")}</span>
            </a>

            <a
              href={SITE_CONFIG.contacts.phoneHref}
              className="glass-panel inline-flex flex-1 sm:flex-initial items-center justify-center gap-2.5 rounded-full px-6 py-3.5 font-mono text-sm text-ink-primary transition-colors hover:border-plumage-botanical/50"
            >
              <Phone className="h-4 w-4 shrink-0 text-plumage-botanical" />
              <span>{SITE_CONFIG.contacts.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Верхний Hero страницы `/services`, sticky-полоса якорных ссылок и 5 детальных разворотов услуг.
 */
export function ServicesShowcaseClient() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("servicesPage");
  const { lenis } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();

  const anchors = useMemo(
    () => [
      ...STUDIO_SERVICES.map((svc) => ({
        id: svc.slug,
        label: `${svc.orderNumber} • ${svc.title[locale]}`,
        isFeed: false,
      })),
      {
        id: "house-feed",
        label: t("anchorFeedLabel"),
        isFeed: true,
      },
      {
        id: "services-faq",
        label: t("anchorFaqLabel"),
        isFeed: false,
      },
    ],
    [locale, t]
  );

  const [activeAnchor, setActiveAnchor] = useState<string>(
    STUDIO_SERVICES[0].slug
  );

  useEffect(() => {
    const elements = anchors
      .map((a) => document.getElementById(a.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveAnchor(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -62% 0px",
        threshold: [0, 0.15],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [anchors]);

  const jumpToSection = (id: string) => {
    setActiveAnchor(id);
    const target = document.getElementById(id);
    if (!target) {
      return;
    }

    if (lenis) {
      lenis.scrollTo(target, { offset: -124, duration: 0.9 });
    } else {
      const y = target.getBoundingClientRect().top + window.scrollY - 124;
      window.scrollTo({
        top: y,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <>
      {/* ====================================================================
          HERO СТРАНИЦЫ УСЛУГ
         ==================================================================== */}
      <header className="pb-10 md:pb-12">
        <div className="max-w-4xl space-y-5">
          <p className="editorial-eyebrow text-plumage-botanical">
            {t("eyebrow")}
          </p>

          <RevealText
            as="h1"
            text={t("title")}
            mode="words"
            className="editorial-h1 text-ink-primary"
          />

          <p className="editorial-lead max-w-3xl">{t("subtitle")}</p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-ink-primary">
              <CheckCircle2 className="h-3.5 w-3.5 text-plumage-botanical" />
              <span>{t("pillZeroStress")}</span>
            </span>
            <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-ink-primary">
              <ShieldCheck className="h-3.5 w-3.5 text-plumage-turquoise" />
              <span>{t("pillSanitized")}</span>
            </span>
            <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-ink-secondary">
              <Sparkles className="h-3.5 w-3.5 text-plumage-coral" />
              <span>{t("pillOpenPrices")}</span>
            </span>
          </div>
        </div>
      </header>

      {/* ====================================================================
          STICKY ЯКОРНАЯ ПАНЕЛЬ БЫСТРОГО ПЕРЕХОДА (5 УСЛУГ + СОБСТВЕННЫЙ КОРМ)
         ==================================================================== */}
      <nav
        aria-label="Services quick jump navigation"
        className="sticky top-[64px] md:top-[70px] z-30 -mx-5 mb-12 overflow-x-auto border-y border-subtle bg-[#06110D]/88 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8 xl:-mx-14 xl:px-14"
      >
        <div className="mx-auto flex min-w-max max-w-7xl items-center gap-2">
          {anchors.map((anchor) => {
            const isActive = activeAnchor === anchor.id;
            return (
              <button
                key={anchor.id}
                type="button"
                onClick={() => jumpToSection(anchor.id)}
                className={cn(
                  "relative z-10 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors",
                  isActive
                    ? "text-[#06110D] font-semibold"
                    : anchor.isFeed
                      ? "border border-plumage-coral/45 bg-plumage-coral/10 text-plumage-coral hover:bg-plumage-coral/20"
                      : "border border-subtle bg-jungle-card/65 text-ink-secondary hover:text-ink-primary"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId={
                      prefersReducedMotion
                        ? undefined
                        : "services-sticky-anchor-pill"
                    }
                    transition={{
                      type: "spring",
                      stiffness: 360,
                      damping: 30,
                    }}
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full bg-plumage-botanical shadow-botanical-glow"
                  />
                ) : null}

                {anchor.isFeed ? <Sprout className="h-3.5 w-3.5" /> : null}
                <span>{anchor.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ====================================================================
          5 ДЕТАЛЬНЫХ РАЗВОРОТОВ УСЛУГ СТУДИИ PARROVIBE
         ==================================================================== */}
      <section className="space-y-10 md:space-y-14">
        {STUDIO_SERVICES.map((service, idx) => (
          <DetailedServiceSpread
            key={service.id}
            service={service}
            index={idx}
            locale={locale}
          />
        ))}
      </section>
    </>
  );
}
