"use client";

import {
  CheckCircle2,
  FlameKindling,
  ShieldCheck,
  Sprout,
  Wind,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RevealText } from "@/components/ui/RevealText";
import { buildFeedOrderLink, HOUSE_FEED_PRODUCTS } from "@/data/feed";
import { hasSpeciesGuide } from "@/data/species-guide";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { formatPrice } from "@/lib/utils";

/**
 * Выделенный флагманский раздел: «Корм собственного производства ParroVibe» (`#house-feed`).
 * Визуально обособлен как премиальная ботаническая линейка с карточками состава, тегами видов,
 * всегда открытыми ценами и прямым заказом каждой позиции в Telegram.
 */
export function HouseFeedShowcaseSection() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("servicesPage");
  const tSpecies = useTranslations("species");

  const advantages = [
    {
      icon: Sprout,
      accent: "text-plumage-botanical bg-plumage-botanical/12 border-plumage-botanical/30",
      title: t("adv1Title"),
      body: t("adv1Body"),
    },
    {
      icon: Wind,
      accent: "text-plumage-turquoise bg-plumage-turquoise/12 border-plumage-turquoise/30",
      title: t("adv2Title"),
      body: t("adv2Body"),
    },
    {
      icon: ShieldCheck,
      accent: "text-plumage-coral bg-plumage-coral/12 border-plumage-coral/30",
      title: t("adv3Title"),
      body: t("adv3Body"),
    },
    {
      icon: FlameKindling,
      accent: "text-plumage-botanical bg-plumage-botanical/12 border-plumage-botanical/30",
      title: t("adv4Title"),
      body: t("adv4Body"),
    },
  ];

  return (
    <section
      id="house-feed"
      className="mt-20 scroll-mt-32 md:mt-28"
    >
      <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-plumage-botanical/30 bg-gradient-to-br from-[#122F23] via-[#0A1B14] to-[#050E0A] p-6 shadow-bento sm:p-10 lg:p-14">
        {/* Изумрудное и коралловое атмосферное свечение линейки */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-plumage-botanical/14 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-plumage-coral/12 blur-3xl"
        />

        {/* Шапка флагманской линейки корма */}
        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-plumage-botanical/35 bg-plumage-botanical/12 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-plumage-botanical">
            <Sprout className="h-3.5 w-3.5" />
            <span>{t("feedSectionEyebrow")}</span>
          </span>

          <RevealText
            as="h2"
            text={t("feedSectionTitle")}
            mode="words"
            className="editorial-h2 text-ink-primary"
          />

          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base md:text-lg">
            {t("feedSectionSubtitle")}
          </p>
        </div>

        {/* Асимметричная Bento-полоса 4 преимуществ собственного производства */}
        <div className="relative z-10 mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {advantages.map((adv, idx) => {
            const Icon = adv.icon;
            const spanClass =
              idx === 0 || idx === 3 ? "lg:col-span-7" : "lg:col-span-5";

            return (
              <div
                key={adv.title}
                className={`rounded-3xl border border-subtle bg-jungle-canvas/70 p-6 backdrop-blur-md ${spanClass}`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${adv.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-base font-bold text-ink-primary">
                      {adv.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-ink-secondary">
                      {adv.body}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3 Флагманские карточки кормов ParroVibe */}
        <div className="relative z-10 mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {HOUSE_FEED_PRODUCTS.map((product, idx) => {
            const orderHref = buildFeedOrderLink(product, locale);
            const accent =
              idx === 0 ? "botanical" : idx === 1 ? "coral" : "turquoise";

            return (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-[2rem] border border-strong bg-jungle-canvas/85 p-5 shadow-bento transition-transform duration-500 ease-editorial hover:-translate-y-1.5"
              >
                <div className="space-y-5">
                  {/* Фото упаковки / текстуры зерна */}
                  <MediaFrame
                    src={product.image.src}
                    alt={product.image.alt[locale]}
                    aspectRatio="4:5"
                    formatHint={product.image.formatHint}
                    accent={accent}
                    badge={`${product.weightGrams} g`}
                    compactPlaceholder
                    className="rounded-2xl"
                  />

                  {/* Бейдж, название и фасовка */}
                  <div className="space-y-2">
                    <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-wider text-plumage-botanical">
                      {product.badge[locale]}
                    </span>
                    <h3 className="font-display text-lg font-bold leading-snug text-ink-primary sm:text-xl">
                      {product.name[locale]}
                    </h3>
                    <p className="font-mono text-xs text-ink-muted">
                      {product.weightLabel[locale]}
                    </p>
                    <p className="pt-1 text-xs sm:text-sm leading-relaxed text-ink-secondary">
                      {product.description[locale]}
                    </p>
                  </div>

                  {/* Теги видов (кликабельные ссылки в Энциклопедию) */}
                  <div className="space-y-2">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {t("suitableSpeciesLabel")}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.targetSpecies.map((sp) => (
                        <Link
                          key={sp}
                          href={hasSpeciesGuide(sp) ? `/guide/${sp}` : "/guide"}
                          className="rounded-full border border-plumage-turquoise/35 bg-plumage-turquoise/10 px-3 py-0.5 font-mono text-[11px] font-medium text-plumage-turquoise transition-colors hover:bg-plumage-turquoise hover:text-[#06110D]"
                        >
                          {tSpecies(sp)}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Ключевые ингредиенты в виде тегов с долями */}
                  <div className="space-y-2">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {t("ingredientsHeading")}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.ingredients.map((ing, ingIdx) => (
                        <span
                          key={ingIdx}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-subtle bg-jungle-surface/85 px-2.5 py-1.5 text-[11px] leading-snug text-ink-primary/90"
                        >
                          {ing.share ? (
                            <span className="font-mono font-semibold text-plumage-botanical">
                              {ing.share}
                            </span>
                          ) : null}
                          <span>{ing.name[locale]}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Польза и суточная норма */}
                  <div className="space-y-2 border-t border-subtle pt-4">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {t("benefitsHeading")}
                    </span>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-ink-secondary">
                      {product.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-plumage-botanical" />
                          <span>{benefit[locale]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-subtle bg-jungle-surface/50 p-3.5 text-xs leading-relaxed text-ink-secondary">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                      {t("dosageHeading")}
                    </span>
                    {product.feedingGuide[locale]}
                  </div>
                </div>

                {/* Всегда заметная цена + Прямая кнопка заказа в Telegram */}
                <div className="mt-6 space-y-3.5 border-t border-subtle pt-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="editorial-price text-2xl text-ink-primary">
                      {formatPrice(product.price, product.currency, locale)}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {product.weightGrams} g
                    </span>
                  </div>

                  <a
                    href={orderHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-plumage-coral px-5 py-3.5 text-sm font-semibold text-ink-primary shadow-coral-glow transition-colors duration-300 hover:bg-plumage-coral-hover"
                  >
                    <TelegramIcon className="h-4 w-4 shrink-0" />
                    <span>{t("orderFeedCta")}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
