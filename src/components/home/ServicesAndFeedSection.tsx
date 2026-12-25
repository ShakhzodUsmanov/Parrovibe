"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  Sparkles,
  Sprout,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RevealText } from "@/components/ui/RevealText";
import { buildFeedOrderLink, HOUSE_FEED_PRODUCTS } from "@/data/feed";
import { buildServiceBookingLink, STUDIO_SERVICES } from "@/data/services";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { cn, formatPrice } from "@/lib/utils";

/**
 * SECTION 04 / 06 — INTERACTIVE SERVICES & SIGNATURE HOUSE FEED SHOWCASE
 * - Desktop: интерактивный список 5 услуг слева + плавный 2D crossfade превью-карточки справа.
 * - Mobile/Tablet: аккуратные раскрывающиеся аккордеон-карточки с открытыми ценами и записью в Telegram.
 * - Внизу секции: выделенная полноширинная Bento-витрина фирменного корма собственного производства ParroVibe.
 */
export function ServicesAndFeedSection() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("home.services");
  const tCta = useTranslations("cta");
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [mobileOpenId, setMobileOpenId] = useState<string>(
    STUDIO_SERVICES[0].id
  );

  const activeService = STUDIO_SERVICES[activeIndex] ?? STUDIO_SERVICES[0];
  const activeBookingHref = buildServiceBookingLink(activeService, locale);

  return (
    <section className="relative border-t border-subtle bg-jungle-surface/45 py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 xl:px-14">
        {/* Шапка секции */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-plumage-turquoise">
                {t("index")}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-8 bg-plumage-turquoise/40"
              />
              <span className="editorial-eyebrow">{t("eyebrow")}</span>
            </div>

            <RevealText
              as="h2"
              text={t("title")}
              mode="words"
              className="editorial-h2 text-ink-primary"
            />

            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {t("subtitle")}
            </p>
          </div>

          <div className="shrink-0">
            <MagneticButton variant="glass" size="md" href="/services">
              <span>{t("allServicesLink")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        {/* ==================================================================
            DESKTOP (lg+): Интерактивный список слева + 2D Crossfade справа
           ================================================================== */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Левая колонка: 5 строк услуг */}
          <div className="lg:col-span-7 divide-y divide-white/[0.07] rounded-3xl border border-subtle bg-jungle-canvas/65 p-3">
            {STUDIO_SERVICES.map((service, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "relative flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plumage-botanical",
                    isSelected ? "text-ink-primary" : "text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId={
                        prefersReducedMotion
                          ? undefined
                          : "active-service-row-pill"
                      }
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 30,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-2xl border border-plumage-botanical/30 bg-jungle-card/95 shadow-bento"
                    />
                  ) : null}

                  <div className="relative z-10 flex items-start gap-4">
                    <span
                      className={cn(
                        "mt-1 font-mono text-xs font-semibold",
                        isSelected
                          ? "text-plumage-botanical"
                          : "text-ink-muted"
                      )}
                    >
                      {service.orderNumber}
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3
                          className={cn(
                            "font-display text-lg font-bold tracking-tight transition-transform duration-300 ease-editorial",
                            isSelected && "translate-x-1"
                          )}
                        >
                          {service.title[locale]}
                        </h3>
                        {service.isSignature ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-plumage-coral/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-plumage-coral">
                            <Sparkles className="h-2.5 w-2.5" />
                            <span>Signature</span>
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-1 line-clamp-1 max-w-md text-xs text-ink-secondary">
                        {service.subtitle[locale]}
                      </p>
                    </div>
                  </div>

                  {/* Всегда видимая открытая стоимость и длительность */}
                  <div className="relative z-10 shrink-0 text-right">
                    <p className="editorial-price text-base text-ink-primary">
                      {formatPrice(service.price, service.currency, locale)}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                      {service.priceUnit[locale]} • {service.duration[locale]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Правая колонка: Живая превью-карточка выбранной услуги с 2D Crossfade */}
          <div className="lg:col-span-5">
            <div className="bento-surface overflow-hidden rounded-3xl p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -10 }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  <MediaFrame
                    src={activeService.image.src}
                    alt={activeService.image.alt[locale]}
                    aspectRatio="16:9"
                    formatHint={activeService.image.formatHint}
                    accent={
                      activeService.category === "boarding"
                        ? "turquoise"
                        : activeService.isSignature
                          ? "coral"
                          : "botanical"
                    }
                    badge={`${activeService.orderNumber} / 05`}
                    priority
                    compactPlaceholder
                    className="rounded-2xl"
                  />

                  <div className="space-y-3 border-b border-subtle pb-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <div>
                        <p className="editorial-price text-2xl text-plumage-botanical">
                          {formatPrice(
                            activeService.price,
                            activeService.currency,
                            locale
                          )}
                        </p>
                        <p className="font-mono text-xs text-ink-muted">
                          {activeService.priceUnit[locale]}
                        </p>
                      </div>

                      <span className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs text-ink-secondary">
                        <Clock className="h-3.5 w-3.5 text-plumage-turquoise" />
                        <span>{activeService.duration[locale]}</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {activeService.sizeTiers.map((tier) => (
                        <div
                          key={tier.id}
                          className="rounded-xl border border-subtle bg-jungle-canvas/70 p-2.5"
                        >
                          <p className="truncate font-display text-[11px] font-bold text-ink-primary">
                            {tier.label[locale]}
                          </p>
                          <p className="truncate font-mono text-[10px] text-ink-muted">
                            {tier.examples[locale]}
                          </p>
                          <p className="editorial-price mt-1 text-xs text-plumage-botanical">
                            {formatPrice(
                              tier.price,
                              activeService.currency,
                              locale
                            )}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {activeService.description[locale]}
                  </p>

                  <div className="space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                      {t("processLabel")}
                    </p>
                    <ul className="space-y-2">
                      {activeService.processSteps.map((step, stepIdx) => (
                        <li
                          key={stepIdx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-primary/90"
                        >
                          <span className="mt-0.5 font-mono text-[10px] text-plumage-botanical">
                            0{stepIdx + 1}
                          </span>
                          <span>{step[locale]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href={activeBookingHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-plumage-coral px-5 py-3 text-sm font-semibold text-ink-primary shadow-coral-glow transition-colors hover:bg-plumage-coral-hover"
                    >
                      <TelegramIcon className="h-4 w-4" />
                      <span>{tCta("bookTelegram")}</span>
                    </a>

                    <Link
                      href="/services"
                      aria-label={t("allServicesLink")}
                      className="glass-panel inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-primary transition-colors hover:border-strong"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ==================================================================
            MOBILE & TABLET (< lg): Аккуратные раскрывающиеся карточки
           ================================================================== */}
        <div className="space-y-3 lg:hidden">
          {STUDIO_SERVICES.map((service) => {
            const isOpen = mobileOpenId === service.id;
            const bookingHref = buildServiceBookingLink(service, locale);

            return (
              <article
                key={service.id}
                className="bento-surface overflow-hidden rounded-3xl"
              >
                <button
                  type="button"
                  onClick={() =>
                    setMobileOpenId((prev) =>
                      prev === service.id ? "" : service.id
                    )
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 p-5 text-left"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-plumage-botanical">
                        {service.orderNumber}
                      </span>
                      <h3 className="font-display text-base font-bold text-ink-primary sm:text-lg">
                        {service.title[locale]}
                      </h3>
                    </div>
                    <p className="font-mono text-xs text-ink-muted">
                      {service.duration[locale]}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <p className="editorial-price text-sm sm:text-base text-ink-primary">
                        {formatPrice(service.price, service.currency, locale)}
                      </p>
                      <p className="font-mono text-[10px] text-ink-muted">
                        {service.priceUnit[locale]}
                      </p>
                    </div>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-ink-secondary transition-transform duration-300",
                        isOpen && "rotate-180 text-plumage-botanical"
                      )}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-4 border-t border-subtle px-5 pb-5 pt-4">
                        <MediaFrame
                          src={service.image.src}
                          alt={service.image.alt[locale]}
                          aspectRatio="16:9"
                          formatHint={service.image.formatHint}
                          compactPlaceholder
                          className="rounded-2xl"
                        />

                        <div className="grid grid-cols-3 gap-2">
                          {service.sizeTiers.map((tier) => (
                            <div
                              key={tier.id}
                              className="rounded-xl border border-subtle bg-jungle-canvas/70 p-2.5"
                            >
                              <p className="truncate font-display text-[11px] font-bold text-ink-primary">
                                {tier.label[locale]}
                              </p>
                              <p className="editorial-price mt-1 text-xs text-plumage-botanical">
                                {formatPrice(
                                  tier.price,
                                  service.currency,
                                  locale
                                )}
                              </p>
                            </div>
                          ))}
                        </div>

                        <p className="text-sm leading-relaxed text-ink-secondary">
                          {service.description[locale]}
                        </p>

                        <a
                          href={bookingHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-plumage-coral px-5 py-3 text-sm font-semibold text-ink-primary shadow-coral-glow"
                        >
                          <TelegramIcon className="h-4 w-4" />
                          <span>{tCta("bookTelegram")}</span>
                        </a>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </article>
            );
          })}
        </div>

        {/* ==================================================================
            ШИРОКАЯ BENTO-ВИТРИНА: КОРМ СОБСТВЕННОГО ПРОИЗВОДСТВА PARROVIBE
           ================================================================== */}
        <div className="mt-10 md:mt-14">
          <div className="relative overflow-hidden rounded-[2rem] border border-plumage-botanical/25 bg-gradient-to-br from-[#112B20] via-[#0B1D16] to-[#07130E] p-7 shadow-bento sm:p-10">
            {/* Мягкое декоративное свечение */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-plumage-botanical/12 blur-3xl"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-plumage-botanical/30 bg-plumage-botanical/10 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-plumage-botanical">
                  <Sprout className="h-3.5 w-3.5" />
                  <span>{t("feedBannerEyebrow")}</span>
                </span>

                <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-ink-primary sm:text-2xl">
                  {t("feedBannerTitle")}
                </h3>

                <p className="text-sm leading-relaxed text-ink-secondary">
                  {t("feedBannerBody")}
                </p>

                <div className="pt-2">
                  <MagneticButton
                    variant="botanical"
                    size="md"
                    href="/services#house-feed"
                  >
                    <span>{t("feedExploreCta")}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </div>

              {/* 3 позиции фирменного корма с открытыми ценами и весом */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:col-span-7">
                {HOUSE_FEED_PRODUCTS.map((product) => {
                  const feedOrderHref = buildFeedOrderLink(product, locale);
                  return (
                    <article
                      key={product.id}
                      className="flex flex-col justify-between rounded-2xl border border-subtle bg-jungle-canvas/70 p-4 backdrop-blur-md transition-colors hover:border-plumage-botanical/40"
                    >
                      <div className="space-y-2">
                        <span className="inline-block font-mono text-[10px] uppercase tracking-wider text-plumage-botanical">
                          {product.badge[locale]}
                        </span>
                        <h4 className="font-display text-sm font-bold leading-snug text-ink-primary">
                          {product.name[locale]}
                        </h4>
                        <p className="font-mono text-[11px] text-ink-muted">
                          {product.weightGrams} g
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-subtle pt-3">
                        <span className="editorial-price text-sm text-ink-primary">
                          {formatPrice(product.price, product.currency, locale)}
                        </span>

                        <a
                          href={feedOrderHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${tCta("orderFeed")}: ${product.name[locale]}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-plumage-coral/15 text-plumage-coral transition-colors hover:bg-plumage-coral hover:text-ink-primary"
                        >
                          <TelegramIcon className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
