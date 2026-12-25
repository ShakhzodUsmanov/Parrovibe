"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Clock,
  MessageSquareQuote,
  Sparkles,
  Volume2,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { getGuideAccentPalette } from "@/components/guide/guide-theme";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RevealText } from "@/components/ui/RevealText";
import { CAIQUE_VARIETIES } from "@/data/caique-varieties";
import { COCKATOO_VARIETIES } from "@/data/cockatoo-varieties";
import { JACO_VARIETIES } from "@/data/jaco-varieties";
import { MACAW_VARIETIES } from "@/data/macaw-varieties";
import { PARROT_LISTINGS } from "@/data/parrots";
import { buildTelegramLink } from "@/data/site.config";
import {
  SPECIES_GUIDES,
  type RatingScale,
} from "@/data/species-guide";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

function MiniScaleBar({
  value,
  barClass,
}: {
  value: RatingScale;
  barClass: string;
}) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((step) => (
        <span
          key={step}
          className={cn(
            "h-1.5 w-3.5 rounded-full transition-colors",
            step <= value ? barClass : "bg-white/10"
          )}
        />
      ))}
    </span>
  );
}

/**
 * Хаб Энциклопедии ухода и выбора попугая (`/guide`):
 * - Автоматически рендерит любое количество видов из `SPECIES_GUIDES` без правок верстки.
 * - Интерактивная таблица сравнения всех видов с подсветкой выбранной колонки.
 */
export function GuideHubClient() {
  const locale = useLocale() as AppLocale;
  const tHub = useTranslations("guideHub");
  const tAtlas = useTranslations("macawAtlas");
  const tCaique = useTranslations("caiqueAtlas");
  const tCockatoo = useTranslations("cockatooAtlas");
  const tJaco = useTranslations("jacoAtlas");
  const tMetrics = useTranslations("metrics");
  const prefersReducedMotion = useReducedMotion();

  const [spotlightSlug, setSpotlightSlug] = useState<string>("all");

  const keeperMatchMessages: Record<AppLocale, string> = {
    ru: "Здравствуйте, ParroVibe! Изучаю энциклопедию на parrovibe.uz и хочу посоветоваться, какой вид попугая лучше подойдет для нашей семьи.",
    uz: "Assalomu alaykum, ParroVibe! parrovibe.uz ensiklopediyasini o‘qiyapman — oilamiz uchun qaysi to‘ti turi ko‘proq mos kelishi bo‘yicha maslahat olmoqchiman.",
    en: "Hello ParroVibe! I am reading the care encyclopedia on parrovibe.uz and would love advice on which parrot species best fits our home.",
  };

  const keeperTelegramHref = buildTelegramLink(keeperMatchMessages[locale]);

  return (
    <main className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8 md:pt-36 xl:px-14">
      {/* ====================================================================
          ВВОДНАЯ ЖУРНАЛЬНАЯ ШАПКА ЭНЦИКЛОПЕДИИ
         ==================================================================== */}
      <header className="border-b border-subtle pb-12 md:pb-16">
        <div className="max-w-4xl space-y-5">
          <p className="editorial-eyebrow text-plumage-botanical">
            {tHub("eyebrow")}
          </p>

          <RevealText
            as="h1"
            text={tHub("title")}
            mode="words"
            className="editorial-h1 text-ink-primary"
          />

          <p className="editorial-lead max-w-3xl">{tHub("subtitle")}</p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <MagneticButton
              variant="botanical"
              size="lg"
              externalHref="#species-comparison"
              target="_self"
            >
              <span>{tHub("jumpToComparison")}</span>
              <ArrowDown className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              variant="primary"
              size="lg"
              externalHref={keeperTelegramHref}
            >
              <TelegramIcon className="h-4 w-4" />
              <span>{tHub("askKeeperCta")}</span>
            </MagneticButton>
          </div>
        </div>
      </header>

      {/* ====================================================================
          КРУПНЫЕ ИНТЕРАКТИВНЫЕ КАРТОЧКИ ВИДОВ (МАСШТАБИРУЕМАЯ СЕТКА)
         ==================================================================== */}
      <section className="mt-12 md:mt-16">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {SPECIES_GUIDES.map((guide, index) => {
            const palette = getGuideAccentPalette(guide.themeAccent);
            const liveCount = PARROT_LISTINGS.filter(
              (p) => p.species === guide.species
            ).length;

            return (
              <motion.article
                key={guide.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 26 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.08, 0.28),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-subtle bg-jungle-card/90 p-6 shadow-bento transition-all duration-500 ease-editorial hover:-translate-y-1.5",
                  palette.borderHoverClass
                )}
              >
                {/* Индивидуальное видовое свечение */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ background: palette.glowCss }}
                />

                <div className="relative z-10 space-y-5">
                  {/* Верхняя строка таксономии и наличия в питомнике */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "font-mono text-xs font-semibold",
                        palette.textClass
                      )}
                    >
                      0{index + 1} • {guide.latinName}
                    </span>

                    {liveCount > 0 ? (
                      <span className="rounded-full border border-plumage-botanical/30 bg-plumage-botanical/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-plumage-botanical">
                        {tHub("availableNowCount", { count: liveCount })}
                      </span>
                    ) : null}
                  </div>

                  {/* Превью-фото вида */}
                  <Link
                    href={`/guide/${guide.slug}`}
                    aria-label={guide.name[locale]}
                    className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plumage-botanical"
                  >
                    <MediaFrame
                      src={guide.heroImage.src}
                      alt={guide.heroImage.alt[locale]}
                      aspectRatio="16:9"
                      sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 560px"
                      formatHint={guide.heroImage.formatHint}
                      accent={palette.mediaAccent}
                      compactPlaceholder
                      className="rounded-2xl"
                    />
                  </Link>

                  {/* Название, регион происхождения и характер */}
                  <div>
                    <p className="font-mono text-[11px] text-ink-muted">
                      {guide.originRegion[locale]}
                    </p>
                    <Link href={`/guide/${guide.slug}`} className="mt-1 block">
                      <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary transition-colors group-hover:text-plumage-botanical">
                        {guide.name[locale]}
                      </h2>
                    </Link>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {guide.tagline[locale]}
                    </p>

                    {/* Прямые теги всех 3 видов и линий Жако прямо в карточке хаба /guide */}
                    {guide.slug === "jaco" ? (
                      <div className="mt-4 space-y-2 rounded-2xl border border-plumage-coral/25 bg-plumage-coral/[0.05] p-3">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-plumage-coral">
                          {tJaco("hubSubspeciesBadge")}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {JACO_VARIETIES.map((v) => (
                            <Link
                              key={v.id}
                              href={`/guide/jaco/${v.slug}`}
                              className="inline-flex items-center gap-1 rounded-full border border-subtle bg-jungle-canvas/80 px-2.5 py-0.5 font-mono text-[10px] text-ink-primary transition-colors hover:border-plumage-botanical/60 hover:text-plumage-botanical"
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{
                                  backgroundColor: v.chromaticColors[0],
                                }}
                              />
                              <span>{v.shortName[locale]}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {/* Прямые теги всех 7 видов и гибридов Ара прямо в карточке хаба /guide */}
                    {guide.slug === "ara" ? (
                      <div className="mt-4 space-y-2 rounded-2xl border border-plumage-turquoise/25 bg-plumage-turquoise/[0.05] p-3">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-plumage-turquoise">
                          {tAtlas("hubSubspeciesBadge")}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {MACAW_VARIETIES.map((v) => (
                            <Link
                              key={v.id}
                              href={`/guide/ara/${v.slug}`}
                              className="inline-flex items-center gap-1 rounded-full border border-subtle bg-jungle-canvas/80 px-2.5 py-0.5 font-mono text-[10px] text-ink-primary transition-colors hover:border-plumage-botanical/60 hover:text-plumage-botanical"
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{
                                  backgroundColor: v.chromaticColors[0],
                                }}
                              />
                              <span>{v.shortName[locale]}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {/* Прямые теги ключевых видов семейства Какаду (5 групп, 15 видов) прямо в карточке хаба /guide */}
                    {guide.slug === "cockatoo" ? (
                      <div className="mt-4 space-y-2 rounded-2xl border border-plumage-botanical/25 bg-plumage-botanical/[0.05] p-3">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-plumage-botanical">
                          {tCockatoo("hubSubspeciesBadge")}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {COCKATOO_VARIETIES.filter((v) =>
                            [
                              "greater-sulphur-crested",
                              "umbrella",
                              "moluccan",
                              "major-mitchell",
                              "goffins",
                              "galah",
                              "gang-gang",
                              "cockatiel",
                              "palm-cockatoo",
                            ].includes(v.slug)
                          ).map((v) => (
                            <Link
                              key={v.id}
                              href={`/guide/cockatoo/${v.slug}`}
                              className="inline-flex items-center gap-1 rounded-full border border-subtle bg-jungle-canvas/80 px-2.5 py-0.5 font-mono text-[10px] text-ink-primary transition-colors hover:border-plumage-botanical/60 hover:text-plumage-botanical"
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{
                                  backgroundColor: v.chromaticColors[0],
                                }}
                              />
                              <span>{v.shortName[locale]}</span>
                            </Link>
                          ))}
                          <Link
                            href="/guide/cockatoo#cockatoo-atlas"
                            className="inline-flex items-center rounded-full border border-plumage-botanical/35 bg-plumage-botanical/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-plumage-botanical transition-colors hover:bg-plumage-botanical/20"
                          >
                            {tCockatoo("moreVarietiesBadge", { count: 6 })}
                          </Link>
                        </div>
                      </div>
                    ) : null}

                    {/* Прямые теги всех 3 форм Каиков (Pionites) прямо в карточке хаба /guide */}
                    {guide.slug === "caique" ? (
                      <div className="mt-4 space-y-2 rounded-2xl border border-[#FF6B35]/25 bg-[#FF6B35]/[0.05] p-3">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-[#FF8A5B]">
                          {tCaique("hubSubspeciesBadge")}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {CAIQUE_VARIETIES.map((v) => (
                            <Link
                              key={v.id}
                              href={`/guide/caique/${v.slug}`}
                              className="inline-flex items-center gap-1 rounded-full border border-subtle bg-jungle-canvas/80 px-2.5 py-0.5 font-mono text-[10px] text-ink-primary transition-colors hover:border-plumage-botanical/60 hover:text-plumage-botanical"
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{
                                  backgroundColor: v.chromaticColors[0],
                                }}
                              />
                              <span>{v.shortName[locale]}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {/* Быстрые иконки-шкалы вида (4 показателя) */}
                  <dl className="space-y-2.5 rounded-2xl border border-subtle bg-jungle-canvas/65 p-4 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-2 text-ink-secondary">
                        <Clock className="h-3.5 w-3.5 text-ink-muted" />
                        <span>{tMetrics("lifespan")}</span>
                      </dt>
                      <dd className="font-mono font-semibold text-ink-primary">
                        {guide.lifespan[locale]}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-2 text-ink-secondary">
                        <MessageSquareQuote className="h-3.5 w-3.5 text-ink-muted" />
                        <span>{tMetrics("talkingAbility")}</span>
                      </dt>
                      <dd>
                        <MiniScaleBar
                          value={guide.talkingAbility}
                          barClass={palette.barClass}
                        />
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-2 text-ink-secondary">
                        <Volume2 className="h-3.5 w-3.5 text-ink-muted" />
                        <span>{tMetrics("noiseLevel")}</span>
                      </dt>
                      <dd>
                        <MiniScaleBar
                          value={guide.noiseLevel}
                          barClass={palette.barClass}
                        />
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-2 text-ink-secondary">
                        <Sparkles className="h-3.5 w-3.5 text-ink-muted" />
                        <span>{tMetrics("careDifficulty")}</span>
                      </dt>
                      <dd>
                        <MiniScaleBar
                          value={guide.careDifficulty}
                          barClass={palette.barClass}
                        />
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Кнопка «Изучить вид» */}
                <div className="relative z-10 mt-6 pt-2">
                  <Link
                    href={`/guide/${guide.slug}`}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-strong bg-jungle-surface px-5 py-3.5 text-sm font-semibold text-ink-primary transition-all duration-300 ease-editorial hover:border-plumage-botanical hover:bg-plumage-botanical hover:text-[#06110D]"
                  >
                    <span>{tHub("exploreSpeciesCta")}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          ИНТЕРАКТИВНАЯ ТАБЛИЦА СРАВНЕНИЯ ВИДОВ (ЖАКО vs АРА vs КАКАДУ + N)
         ==================================================================== */}
      <section
        id="species-comparison"
        className="mt-20 scroll-mt-28 border-t border-subtle pt-16 md:mt-28 md:pt-20"
      >
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="editorial-eyebrow text-plumage-turquoise">
              {tHub("comparisonEyebrow")}
            </p>
            <RevealText
              as="h2"
              text={tHub("comparisonTitle")}
              mode="words"
              className="editorial-h2 text-ink-primary"
            />
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {tHub("comparisonSubtitle")}
            </p>
          </div>

          {/* Переключатель акцента колонки вида */}
          <div
            role="tablist"
            aria-label={tHub("comparisonTitle")}
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-subtle bg-jungle-surface/85 p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={spotlightSlug === "all"}
              onClick={() => setSpotlightSlug("all")}
              className={cn(
                "relative z-10 rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors",
                spotlightSlug === "all"
                  ? "text-[#06110D]"
                  : "text-ink-secondary hover:text-ink-primary"
              )}
            >
              {spotlightSlug === "all" ? (
                <motion.span
                  layoutId={
                    prefersReducedMotion
                      ? undefined
                      : "comparison-spotlight-pill"
                  }
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-full bg-plumage-botanical"
                />
              ) : null}
              <span>{tHub("highlightAll")}</span>
            </button>

            {SPECIES_GUIDES.map((guide) => {
              const isSelected = spotlightSlug === guide.slug;
              return (
                <button
                  key={guide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSpotlightSlug(guide.slug)}
                  className={cn(
                    "relative z-10 rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors",
                    isSelected
                      ? "text-[#06110D]"
                      : "text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId={
                        prefersReducedMotion
                          ? undefined
                          : "comparison-spotlight-pill"
                      }
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full bg-plumage-botanical"
                    />
                  ) : null}
                  <span>{guide.shortName[locale]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Адаптивная стеклянная матрица с горизонтальным скроллом на узких экранах */}
        <div className="bento-surface overflow-x-auto rounded-[2rem] p-2 sm:p-4">
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-subtle">
                <th className="w-48 p-4 font-mono text-xs uppercase tracking-wider text-ink-muted">
                  ParroVibe Matrix
                </th>
                {SPECIES_GUIDES.map((guide) => {
                  const palette = getGuideAccentPalette(guide.themeAccent);
                  const isSpotlit =
                    spotlightSlug === "all" || spotlightSlug === guide.slug;
                  const isFocusedSingle = spotlightSlug === guide.slug;

                  return (
                    <th
                      key={guide.id}
                      onClick={() =>
                        setSpotlightSlug((prev) =>
                          prev === guide.slug ? "all" : guide.slug
                        )
                      }
                      className={cn(
                        "cursor-pointer rounded-t-2xl p-4 align-top transition-opacity duration-300",
                        !isSpotlit && "opacity-40",
                        isFocusedSingle && palette.spotlightBorderClass
                      )}
                    >
                      <span
                        className={cn(
                          "block font-mono text-[10px] uppercase tracking-wider",
                          palette.textClass
                        )}
                      >
                        {guide.latinName}
                      </span>
                      <span className="mt-1 block font-display text-lg font-bold text-ink-primary">
                        {guide.shortName[locale]}
                      </span>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.06]">
              {/* Вес и размах крыльев */}
              <tr>
                <th className="p-4 font-mono text-xs font-medium text-ink-muted">
                  {tHub("rowSize")}
                </th>
                {SPECIES_GUIDES.map((guide) => {
                  const isSpotlit =
                    spotlightSlug === "all" || spotlightSlug === guide.slug;
                  return (
                    <td
                      key={guide.id}
                      className={cn(
                        "p-4 font-mono text-xs text-ink-primary transition-opacity duration-300",
                        !isSpotlit && "opacity-40"
                      )}
                    >
                      <span className="block font-semibold">
                        {guide.weight[locale]}
                      </span>
                      <span className="text-ink-secondary">
                        ↔ {guide.wingspan[locale]}
                      </span>
                    </td>
                  );
                })}
              </tr>

              {/* Срок жизни */}
              <tr>
                <th className="p-4 font-mono text-xs font-medium text-ink-muted">
                  {tHub("rowLifespan")}
                </th>
                {SPECIES_GUIDES.map((guide) => {
                  const isSpotlit =
                    spotlightSlug === "all" || spotlightSlug === guide.slug;
                  return (
                    <td
                      key={guide.id}
                      className={cn(
                        "p-4 font-mono text-sm font-semibold text-ink-primary transition-opacity duration-300",
                        !isSpotlit && "opacity-40"
                      )}
                    >
                      {guide.lifespan[locale]}
                    </td>
                  );
                })}
              </tr>

              {/* Разговорчивость и речь */}
              <tr>
                <th className="p-4 font-mono text-xs font-medium text-ink-muted">
                  {tHub("rowSpeech")}
                </th>
                {SPECIES_GUIDES.map((guide) => {
                  const palette = getGuideAccentPalette(guide.themeAccent);
                  const isSpotlit =
                    spotlightSlug === "all" || spotlightSlug === guide.slug;
                  return (
                    <td
                      key={guide.id}
                      className={cn(
                        "p-4 transition-opacity duration-300",
                        !isSpotlit && "opacity-40"
                      )}
                    >
                      <MiniScaleBar
                        value={guide.talkingAbility}
                        barClass={palette.barClass}
                      />
                    </td>
                  );
                })}
              </tr>

              {/* Уровень шума */}
              <tr>
                <th className="p-4 font-mono text-xs font-medium text-ink-muted">
                  {tHub("rowNoise")}
                </th>
                {SPECIES_GUIDES.map((guide) => {
                  const palette = getGuideAccentPalette(guide.themeAccent);
                  const isSpotlit =
                    spotlightSlug === "all" || spotlightSlug === guide.slug;
                  return (
                    <td
                      key={guide.id}
                      className={cn(
                        "p-4 transition-opacity duration-300",
                        !isSpotlit && "opacity-40"
                      )}
                    >
                      <MiniScaleBar
                        value={guide.noiseLevel}
                        barClass={palette.barClass}
                      />
                    </td>
                  );
                })}
              </tr>

              {/* Социальность */}
              <tr>
                <th className="p-4 font-mono text-xs font-medium text-ink-muted">
                  {tHub("rowSociality")}
                </th>
                {SPECIES_GUIDES.map((guide) => {
                  const palette = getGuideAccentPalette(guide.themeAccent);
                  const isSpotlit =
                    spotlightSlug === "all" || spotlightSlug === guide.slug;
                  return (
                    <td
                      key={guide.id}
                      className={cn(
                        "p-4 transition-opacity duration-300",
                        !isSpotlit && "opacity-40"
                      )}
                    >
                      <MiniScaleBar
                        value={guide.socialityLevel}
                        barClass={palette.barClass}
                      />
                    </td>
                  );
                })}
              </tr>

              {/* Сложность ухода */}
              <tr>
                <th className="p-4 font-mono text-xs font-medium text-ink-muted">
                  {tHub("rowCare")}
                </th>
                {SPECIES_GUIDES.map((guide) => {
                  const palette = getGuideAccentPalette(guide.themeAccent);
                  const isSpotlit =
                    spotlightSlug === "all" || spotlightSlug === guide.slug;
                  return (
                    <td
                      key={guide.id}
                      className={cn(
                        "p-4 transition-opacity duration-300",
                        !isSpotlit && "opacity-40"
                      )}
                    >
                      <MiniScaleBar
                        value={guide.careDifficulty}
                        barClass={palette.barClass}
                      />
                    </td>
                  );
                })}
              </tr>

              {/* Минимальный вольер */}
              <tr>
                <th className="p-4 font-mono text-xs font-medium text-ink-muted">
                  {tHub("rowCage")}
                </th>
                {SPECIES_GUIDES.map((guide) => {
                  const isSpotlit =
                    spotlightSlug === "all" || spotlightSlug === guide.slug;
                  return (
                    <td
                      key={guide.id}
                      className={cn(
                        "p-4 text-xs leading-relaxed text-ink-secondary transition-opacity duration-300",
                        !isSpotlit && "opacity-40"
                      )}
                    >
                      {guide.cageRequirements.minDimensions[locale]}
                    </td>
                  );
                })}
              </tr>

              {/* Характер */}
              <tr>
                <th className="p-4 font-mono text-xs font-medium text-ink-muted">
                  {tHub("rowCharacter")}
                </th>
                {SPECIES_GUIDES.map((guide) => {
                  const isSpotlit =
                    spotlightSlug === "all" || spotlightSlug === guide.slug;
                  return (
                    <td
                      key={guide.id}
                      className={cn(
                        "p-4 text-xs leading-relaxed text-ink-primary/90 transition-opacity duration-300",
                        !isSpotlit && "opacity-40"
                      )}
                    >
                      {guide.characterSummary[locale]}
                    </td>
                  );
                })}
              </tr>

              {/* Переход в подробное досье */}
              <tr>
                <th className="p-4 font-mono text-xs font-medium text-ink-muted">
                  {tHub("rowAction")}
                </th>
                {SPECIES_GUIDES.map((guide) => {
                  const palette = getGuideAccentPalette(guide.themeAccent);
                  const isSpotlit =
                    spotlightSlug === "all" || spotlightSlug === guide.slug;
                  return (
                    <td
                      key={guide.id}
                      className={cn(
                        "p-4 transition-opacity duration-300",
                        !isSpotlit && "opacity-40"
                      )}
                    >
                      <Link
                        href={`/guide/${guide.slug}`}
                        className={cn(
                          "inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider hover:underline underline-offset-4",
                          palette.textClass
                        )}
                      >
                        <span>{tHub("openDossier")}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-5 font-mono text-xs text-ink-muted">
          * {tHub("scaleNote")}
        </p>
      </section>
    </main>
  );
}
