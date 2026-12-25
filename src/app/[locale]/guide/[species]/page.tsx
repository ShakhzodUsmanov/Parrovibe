import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Sprout,
} from "lucide-react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CaiqueAtlasSection } from "@/components/guide/CaiqueAtlasSection";
import { CinematicSpeciesHeader } from "@/components/guide/CinematicSpeciesHeader";
import { CockatooAtlasSection } from "@/components/guide/CockatooAtlasSection";
import { getGuideAccentPalette } from "@/components/guide/guide-theme";
import { JacoAtlasSection } from "@/components/guide/JacoAtlasSection";
import { MacawAtlasSection } from "@/components/guide/MacawAtlasSection";
import {
  SpeciesAnchorNav,
  SpeciesCharacteristicScales,
  SpeciesFaqAccordion,
  SpeciesInteractiveChecklist,
  type AnchorChapter,
} from "@/components/guide/SpeciesInteractiveModules";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { ParrotShowcaseCard } from "@/components/parrots/ParrotShowcaseCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  CAIQUE_FAMILY_HERO_MEDIA,
  CAIQUE_VARIETIES,
} from "@/data/caique-varieties";
import {
  COCKATOO_FAMILY_HERO_MEDIA,
  COCKATOO_GROUPS,
} from "@/data/cockatoo-varieties";
import { buildFeedOrderLink, HOUSE_FEED_PRODUCTS } from "@/data/feed";
import {
  JACO_FAMILY_HERO_MEDIA,
  JACO_VARIETIES,
} from "@/data/jaco-varieties";
import {
  MACAW_FAMILY_HERO_MEDIA,
  MACAW_VARIETIES,
} from "@/data/macaw-varieties";
import { PARROT_LISTINGS } from "@/data/parrots";
import { buildTelegramLink } from "@/data/site.config";
import { getSpeciesGuideBySlug, SPECIES_GUIDES } from "@/data/species-guide";
import type { AppLocale, ParrotSpeciesId } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildLocalizedPageMetadata } from "@/lib/seo";
import { cn, formatPrice } from "@/lib/utils";

interface SpeciesGuidePageProps {
  params: Promise<{ locale: string; species: string }>;
}

/**
 * Статическая генерация страниц `/guide/[species]` для всех видов из `SPECIES_GUIDES`
 * (`jaco`, `ara`, `cockatoo`, а также любых будущих видов).
 */
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    SPECIES_GUIDES.map((guide) => ({
      locale,
      species: guide.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: SpeciesGuidePageProps): Promise<Metadata> {
  const { locale, species } = await params;
  const activeLocale = (
    hasLocale(routing.locales, locale) ? locale : routing.defaultLocale
  ) as AppLocale;

  const guide = getSpeciesGuideBySlug(species);
  if (!guide) {
    return {};
  }

  return buildLocalizedPageMetadata({
    locale: activeLocale,
    pathname: `/guide/${guide.slug}`,
    title: `${guide.name[activeLocale]} (${guide.latinName})`,
    description: guide.editorialIntro[activeLocale],
    ogImage: guide.heroImage.src,
  });
}

export default async function SpeciesGuideDetailPage({
  params,
}: SpeciesGuidePageProps) {
  const { locale, species } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const guide = getSpeciesGuideBySlug(species);
  if (!guide) {
    notFound();
  }

  setRequestLocale(locale);
  const typedLocale = locale as AppLocale;

  const t = await getTranslations({
    locale: typedLocale,
    namespace: "guideDetail",
  });
  const tMetrics = await getTranslations({
    locale: typedLocale,
    namespace: "metrics",
  });
  const tCta = await getTranslations({
    locale: typedLocale,
    namespace: "cta",
  });
  const tAtlas = await getTranslations({
    locale: typedLocale,
    namespace: "macawAtlas",
  });
  const tCaique = await getTranslations({
    locale: typedLocale,
    namespace: "caiqueAtlas",
  });
  const tJaco = await getTranslations({
    locale: typedLocale,
    namespace: "jacoAtlas",
  });
  const tCockatoo = await getTranslations({
    locale: typedLocale,
    namespace: "cockatooAtlas",
  });

  const isJacoFamily = guide.slug === "jaco";
  const isAraFamily = guide.slug === "ara";
  const isCockatooFamily = guide.slug === "cockatoo";
  const isCaiqueFamily = guide.slug === "caique";
  const palette = getGuideAccentPalette(guide.themeAccent);

  const chapters: AnchorChapter[] = [
    ...(isJacoFamily
      ? [
          { id: "jaco-atlas", label: tJaco("exploreAtlasBtn") },
          { id: "jaco-gallery", label: tJaco("navGallery") },
        ]
      : []),
    ...(isAraFamily
      ? [{ id: "macaw-atlas", label: tAtlas("exploreAtlasBtn") }]
      : []),
    ...(isCockatooFamily
      ? [{ id: "cockatoo-atlas", label: tCockatoo("exploreAtlasBtn") }]
      : []),
    ...(isCaiqueFamily
      ? [{ id: "caique-atlas", label: tCaique("exploreAtlasBtn") }]
      : []),
    { id: "overview", label: t("navOverview") },
    { id: "metrics", label: t("navMetrics") },
    { id: "nutrition", label: t("navNutrition") },
    { id: "care", label: t("navCare") },
    { id: "habitat", label: t("navHabitat") },
    { id: "checklist", label: t("navChecklist") },
    { id: "faq", label: t("navFaq") },
  ];

  const otherGuides = SPECIES_GUIDES.filter((g) => g.slug !== guide.slug).map(
    (g) => ({
      slug: g.slug,
      shortName: g.shortName[typedLocale],
      latinName: g.latinName,
    })
  );

  // Автоматический подбор корма ParroVibe для этого вида (если вид новый — показываем все 3 базовые линейки)
  const matchedFeeds = HOUSE_FEED_PRODUCTS.filter((feed) =>
    feed.targetSpecies.includes(guide.species as ParrotSpeciesId)
  );
  const feedsToDisplay =
    matchedFeeds.length > 0 ? matchedFeeds : HOUSE_FEED_PRODUCTS;

  // Автоматическая подтяжка доступных попугаев ЭТОГО вида из src/data/parrots.ts
  const matchingParrots = PARROT_LISTINGS.filter(
    (parrot) => parrot.species === guide.species
  );

  const speciesConsultMessages: Record<AppLocale, string> = {
    ru: `Здравствуйте, ParroVibe! Изучил гид по виду «${guide.name.ru}» на parrovibe.uz. Хочу проконсультироваться по содержанию и доступным птенцам.`,
    uz: `Assalomu alaykum, ParroVibe! parrovibe.uz saytida «${guide.name.uz}» bo‘yicha qo‘llanmani o‘qib chiqdim. Parvarish va mavjud polaponlar haqida maslahat olmoqchiman.`,
    en: `Hello ParroVibe! I just read the "${guide.name.en}" care guide on parrovibe.uz and would like to consult on husbandry and available fledglings.`,
  };
  const speciesTelegramHref = buildTelegramLink(
    speciesConsultMessages[typedLocale]
  );

  const nutritionBarColors = [
    "bg-plumage-botanical",
    "bg-plumage-turquoise",
    "bg-plumage-coral",
  ];

  const speciesIndex = SPECIES_GUIDES.findIndex((g) => g.slug === guide.slug);
  const prevGuide =
    SPECIES_GUIDES[
      (speciesIndex - 1 + SPECIES_GUIDES.length) % SPECIES_GUIDES.length
    ];
  const nextGuide =
    SPECIES_GUIDES[(speciesIndex + 1) % SPECIES_GUIDES.length];

  const heroChromaticMap: Record<
    string,
    readonly [string, string, string]
  > = {
    jaco: ["#FF4D2E", "#9AB0A4", "#F4F7F5"],
    ara: ["#FF4D2E", "#00C2FF", "#4ADE80"],
    cockatoo: ["#A3E635", "#F4F7F5", "#4ADE80"],
    caique: ["#FF6B35", "#4ADE80", "#FACC15"],
  };
  const chromaticColors =
    heroChromaticMap[guide.slug] ?? ["#4ADE80", "#00C2FF", "#FF4D2E"];

  const headerDisplayWord = isJacoFamily
    ? tJaco("overviewDisplayWord")
    : isAraFamily
      ? tAtlas("overviewDisplayWord")
      : isCockatooFamily
        ? tCockatoo("overviewDisplayWord")
        : isCaiqueFamily
          ? tCaique("overviewDisplayWord")
          : guide.slug.toUpperCase();

  const headerHeadline = isJacoFamily
    ? tJaco("overviewHeroHeadline")
    : isAraFamily
      ? tAtlas("overviewHeroHeadline")
      : isCockatooFamily
        ? tCockatoo("overviewHeroHeadline")
        : isCaiqueFamily
          ? tCaique("overviewHeroHeadline")
          : guide.name[typedLocale].toUpperCase();

  const headerQuote = isJacoFamily
    ? tJaco("overviewHeroQuote")
    : isAraFamily
      ? tAtlas("overviewHeroQuote")
      : isCockatooFamily
        ? tCockatoo("overviewHeroQuote")
        : isCaiqueFamily
          ? tCaique("overviewHeroQuote")
          : guide.tagline[typedLocale];

  const headerMedia = isJacoFamily
    ? JACO_FAMILY_HERO_MEDIA
    : isAraFamily
      ? MACAW_FAMILY_HERO_MEDIA
      : isCockatooFamily
        ? COCKATOO_FAMILY_HERO_MEDIA
        : isCaiqueFamily
          ? CAIQUE_FAMILY_HERO_MEDIA
          : guide.heroImage;

  return (
    <main className="relative overflow-x-clip pb-24">
      {/* ====================================================================
          ПОЛНОЭКРАННЫЙ КИНЕМАТОГРАФИЧНЫЙ HEADER ВИДА / СЕМЕЙСТВА АРА ИЛИ КАИКОВ
         ==================================================================== */}
      <CinematicSpeciesHeader
        indexNumber={`0${speciesIndex + 1}`}
        totalCount={`0${SPECIES_GUIDES.length}`}
        displayWord={headerDisplayWord}
        chromaticColors={chromaticColors}
        badgeText={guide.originRegion[typedLocale]}
        latinOrFormula={guide.latinName}
        headline={headerHeadline}
        quote={headerQuote}
        imageSrc={headerMedia.src}
        imageAlt={headerMedia.alt[typedLocale]}
        imageFormatHint={headerMedia.formatHint}
        breadcrumbs={[
          { label: t("breadcrumbHome"), href: "/" },
          { label: t("breadcrumbHub"), href: "/guide" },
          { label: guide.shortName[typedLocale] },
        ]}
        backLink={{
          label: tCta("backToGuides"),
          href: "/guide",
        }}
        actionsSlot={
          isJacoFamily ? (
            <div className="flex flex-wrap items-center gap-2">
              {JACO_VARIETIES.map((v) => (
                <Link
                  key={v.id}
                  href={`/guide/jaco/${v.slug}`}
                  className="glass-deep inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-ink-primary transition-colors hover:border-plumage-botanical/60 hover:text-plumage-botanical"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: v.chromaticColors[0] }}
                  />
                  <span>{v.shortName[typedLocale]}</span>
                </Link>
              ))}
            </div>
          ) : isAraFamily ? (
            <div className="flex flex-wrap items-center gap-2">
              {MACAW_VARIETIES.map((v) => (
                <Link
                  key={v.id}
                  href={`/guide/ara/${v.slug}`}
                  className="glass-deep inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-ink-primary transition-colors hover:border-plumage-botanical/60 hover:text-plumage-botanical"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: v.chromaticColors[0] }}
                  />
                  <span>{v.shortName[typedLocale]}</span>
                </Link>
              ))}
            </div>
          ) : isCockatooFamily ? (
            <div className="flex flex-wrap items-center gap-2">
              {COCKATOO_GROUPS.map((group) => (
                <a
                  key={group.id}
                  href="#cockatoo-atlas"
                  className="glass-deep inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-ink-primary transition-colors hover:border-plumage-botanical/60 hover:text-plumage-botanical"
                >
                  <span className="h-2 w-2 rounded-full bg-plumage-botanical" />
                  <span>{group.shortTabLabel[typedLocale]}</span>
                </a>
              ))}
            </div>
          ) : isCaiqueFamily ? (
            <div className="flex flex-wrap items-center gap-2">
              {CAIQUE_VARIETIES.map((v) => (
                <Link
                  key={v.id}
                  href={`/guide/caique/${v.slug}`}
                  className="glass-deep inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-ink-primary transition-colors hover:border-plumage-botanical/60 hover:text-plumage-botanical"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: v.chromaticColors[0] }}
                  />
                  <span>{v.shortName[typedLocale]}</span>
                </Link>
              ))}
            </div>
          ) : undefined
        }
        prevLink={{
          label: tAtlas("prevVariety"),
          shortTitle: prevGuide.shortName[typedLocale],
          href: `/guide/${prevGuide.slug}`,
        }}
        nextLink={{
          label: tAtlas("nextVariety"),
          shortTitle: nextGuide.shortName[typedLocale],
          href: `/guide/${nextGuide.slug}`,
        }}
        scrollTargetId={
          isJacoFamily
            ? "jaco-atlas"
            : isAraFamily
              ? "macaw-atlas"
              : isCockatooFamily
                ? "cockatoo-atlas"
                : isCaiqueFamily
                  ? "caique-atlas"
                  : "overview"
        }
        scrollLabel={
          isJacoFamily
            ? tJaco("exploreAtlasBtn")
            : isAraFamily
              ? tAtlas("exploreAtlasBtn")
              : isCockatooFamily
                ? tCockatoo("exploreAtlasBtn")
                : isCaiqueFamily
                  ? tCaique("exploreAtlasBtn")
                  : tAtlas("scrollDossier")
        }
        stats={[
          {
            label: tMetrics("lifespan"),
            value: guide.lifespan[typedLocale],
          },
          {
            label: tMetrics("weight"),
            value: guide.weight[typedLocale],
          },
          {
            label: tMetrics("wingspan"),
            value: guide.wingspan[typedLocale],
          },
        ]}
      />

      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 xl:px-14">
        {/* АТЛАС ВИДОВ ЖАКО, АРА, КАКАДУ ИЛИ КАИКОВ (рендерится перед общими правилами ухода) */}
        {isJacoFamily ? <JacoAtlasSection /> : null}
        {isAraFamily ? <MacawAtlasSection /> : null}
        {isCockatooFamily ? <CockatooAtlasSection /> : null}
        {isCaiqueFamily ? <CaiqueAtlasSection /> : null}

        {/* Мобильная sticky-навигация по главам */}
        <div
          className={
            isJacoFamily || isAraFamily || isCockatooFamily || isCaiqueFamily
              ? "pt-10"
              : undefined
          }
        >
          <SpeciesAnchorNav
            chapters={chapters}
            currentSlug={guide.slug}
            otherGuides={otherGuides}
            locale={typedLocale}
            variant="mobile"
          />
        </div>

        {/* ==================================================================
            ОСНОВНАЯ ЖУРНАЛЬНАЯ СЕТКА: STICKY TOC СЛЕВА + 7 ГЛАВ СПРАВА
           ================================================================== */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start xl:gap-12">
          <div className="lg:col-span-3">
            <SpeciesAnchorNav
              chapters={chapters}
              currentSlug={guide.slug}
              otherGuides={otherGuides}
              locale={typedLocale}
              variant="desktop"
            />
          </div>

          <div className="lg:col-span-9 space-y-16 md:space-y-20">
            {/* 01 • ОБЗОР */}
            <section id="overview" className="scroll-mt-32 space-y-6">
              <div className="space-y-2">
                <p className={cn("editorial-eyebrow", palette.textClass)}>
                  {t("overviewEyebrow")}
                </p>
                <h2 className="editorial-h2 text-ink-primary">
                  {t("overviewTitle")}
                </h2>
              </div>

              <div className="bento-surface rounded-3xl p-6 sm:p-9 space-y-6">
                <p className="text-base leading-relaxed text-ink-primary/92 sm:text-lg">
                  {guide.editorialIntro[typedLocale]}
                </p>

                <div className="rounded-2xl border border-plumage-botanical/25 bg-plumage-botanical/[0.06] p-4 sm:p-5">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-plumage-botanical">
                    {t("characterCalloutLabel")}
                  </span>
                  <p className="mt-1.5 font-display text-sm sm:text-base font-semibold text-ink-primary">
                    {guide.characterSummary[typedLocale]}
                  </p>
                </div>
              </div>
            </section>

            {/* 02 • ХАРАКТЕРИСТИКИ (АНИМИРОВАННЫЕ 2D-ШКАЛЫ) */}
            <section id="metrics" className="scroll-mt-32 space-y-6">
              <div className="space-y-2">
                <p className={cn("editorial-eyebrow", palette.textClass)}>
                  {t("metricsEyebrow")}
                </p>
                <h2 className="editorial-h2 text-ink-primary">
                  {t("metricsTitle")}
                </h2>
              </div>

              <SpeciesCharacteristicScales
                lifespanLabel={guide.lifespan[typedLocale]}
                lifespanYearsNumeric={guide.lifespanYearsNumeric}
                talkingAbility={guide.talkingAbility}
                noiseLevel={guide.noiseLevel}
                socialityLevel={guide.socialityLevel}
                careDifficulty={guide.careDifficulty}
                themeAccent={guide.themeAccent}
              />
            </section>

            {/* 03 • ПИТАНИЕ, РАЦИОН, «МОЖНО / НЕЛЬЗЯ» И СВЯЗКА С КОРМОМ PARROVIBE */}
            <section id="nutrition" className="scroll-mt-32 space-y-6">
              <div className="space-y-2">
                <p className={cn("editorial-eyebrow", palette.textClass)}>
                  {t("nutritionEyebrow")}
                </p>
                <h2 className="editorial-h2 text-ink-primary">
                  {t("nutritionTitle")}
                </h2>
              </div>

              {/* Визуальная пропорция суточного рациона */}
              <div className="bento-surface rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-white/[0.07] p-0.5 gap-1">
                  {guide.nutrition.map((seg, idx) => (
                    <div
                      key={idx}
                      style={{ width: `${seg.sharePercent}%` }}
                      className={cn(
                        "h-full rounded-full",
                        nutritionBarColors[idx % nutritionBarColors.length]
                      )}
                      title={`${seg.category[typedLocale]} — ${seg.sharePercent}%`}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {guide.nutrition.map((seg, idx) => (
                    <article
                      key={idx}
                      className="rounded-2xl border border-subtle bg-jungle-canvas/65 p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-2xl font-bold text-ink-primary">
                          {seg.sharePercent}%
                        </span>
                        <span
                          className={cn(
                            "h-2.5 w-2.5 rounded-full",
                            nutritionBarColors[idx % nutritionBarColors.length]
                          )}
                        />
                      </div>
                      <h3 className="font-display text-base font-bold leading-snug text-ink-primary">
                        {seg.category[typedLocale]}
                      </h3>
                      <p className="text-xs leading-relaxed text-ink-secondary">
                        {seg.details[typedLocale]}
                      </p>
                      <ul className="space-y-1.5 border-t border-subtle pt-3 text-xs text-ink-primary/90">
                        {seg.examples.map((ex, exIdx) => (
                          <li key={exIdx} className="flex items-start gap-2">
                            <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-plumage-botanical" />
                            <span>{ex[typedLocale]}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>

              {/* Карточки «Можно / Строго нельзя» */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <article className="rounded-3xl border border-plumage-botanical/30 bg-[#0C241A]/90 p-6 space-y-4">
                  <div className="flex items-center gap-2.5 text-plumage-botanical">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <h3 className="font-display text-base font-bold">
                      {t("safeTitle")}
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-ink-secondary">
                    {guide.safeFoods.map((food, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-plumage-botanical" />
                        <span>{food[typedLocale]}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="rounded-3xl border border-plumage-coral/35 bg-[#221210]/70 p-6 space-y-4">
                  <div className="flex items-center gap-2.5 text-plumage-coral">
                    <AlertTriangle className="h-5 w-5 shrink-0" />
                    <h3 className="font-display text-base font-bold">
                      {t("toxicTitle")}
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-ink-secondary">
                    {guide.toxicFoods.map((food, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-plumage-coral" />
                        <span>{food[typedLocale]}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>

              {/* Нативная связка с линейкой корма собственного производства ParroVibe */}
              <div className="rounded-3xl border border-plumage-botanical/30 bg-gradient-to-br from-[#122E22] to-[#081610] p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-plumage-botanical">
                      <Sprout className="h-3.5 w-3.5" />
                      <span>{t("houseFeedCalloutTag")}</span>
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-ink-primary sm:text-xl">
                      {t("houseFeedCalloutTitle")}
                    </h3>
                  </div>

                  <Link
                    href="/services#house-feed"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-plumage-botanical hover:underline underline-offset-4"
                  >
                    <span>{t("houseFeedCalloutLink")}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {feedsToDisplay.map((feed) => (
                    <div
                      key={feed.id}
                      className="flex flex-col justify-between rounded-2xl border border-subtle bg-jungle-canvas/70 p-4"
                    >
                      <div>
                        <span className="font-mono text-[10px] uppercase text-plumage-botanical">
                          {feed.badge[typedLocale]}
                        </span>
                        <p className="mt-1 font-display text-xs sm:text-sm font-bold text-ink-primary">
                          {feed.name[typedLocale]}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-subtle pt-2.5">
                        <span className="editorial-price text-xs sm:text-sm text-ink-primary">
                          {formatPrice(feed.price, feed.currency, typedLocale)}
                        </span>
                        <a
                          href={buildFeedOrderLink(feed, typedLocale)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={feed.name[typedLocale]}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-plumage-coral/20 text-plumage-coral transition-colors hover:bg-plumage-coral hover:text-ink-primary"
                        >
                          <TelegramIcon className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 04 • УХОД, ГИГИЕНА, КУПАНИЕ И НАТИВНАЯ СВЯЗКА С ГРУМИНГ-СТУДИЕЙ */}
            <section id="care" className="scroll-mt-32 space-y-6">
              <div className="space-y-2">
                <p className={cn("editorial-eyebrow", palette.textClass)}>
                  {t("careEyebrow")}
                </p>
                <h2 className="editorial-h2 text-ink-primary">
                  {t("careTitle")}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {guide.careTips.map((tip, idx) => (
                  <article
                    key={idx}
                    className="bento-surface rounded-3xl p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <Sparkles className={cn("h-4 w-4", palette.textClass)} />
                      <span className="font-mono text-xs text-ink-muted">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold leading-snug text-ink-primary">
                      {tip.title[typedLocale]}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-ink-secondary">
                      {tip.description[typedLocale]}
                    </p>
                  </article>
                ))}
              </div>

              {/* Контрастный журнальный блок (#F2F4F0) перехода на /services */}
              <div className="editorial-light-block flex flex-col justify-between gap-6 rounded-3xl p-7 shadow-bento sm:flex-row sm:items-center sm:p-8">
                <div className="max-w-xl space-y-2">
                  <span className="inline-block rounded-full bg-[#091712]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#091712]">
                    {t("groomingBannerTag")}
                  </span>
                  <h3 className="font-display text-lg font-bold leading-snug text-[#091712] sm:text-xl">
                    {t("groomingBannerTitle")}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#091712]/78">
                    {t("groomingBannerBody")}
                  </p>
                </div>

                <Link
                  href="/services"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#091712] px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#F4F7F5] transition-transform duration-300 hover:scale-[1.03]"
                >
                  <span>{t("groomingBannerCta")}</span>
                  <ArrowUpRight className="h-4 w-4 text-plumage-coral" />
                </Link>
              </div>
            </section>

            {/* 05 • КЛЕТКА, СРЕДА И РЕЖИМ ДНЯ */}
            <section id="habitat" className="scroll-mt-32 space-y-6">
              <div className="space-y-2">
                <p className={cn("editorial-eyebrow", palette.textClass)}>
                  {t("habitatEyebrow")}
                </p>
                <h2 className="editorial-h2 text-ink-primary">
                  {t("habitatTitle")}
                </h2>
              </div>

              {/* 4 параметра вольера */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <article className="bento-surface rounded-3xl p-6 space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-plumage-turquoise">
                    {t("cageMinDim")}
                  </span>
                  <p className="font-display text-sm sm:text-base font-semibold text-ink-primary">
                    {guide.cageRequirements.minDimensions[typedLocale]}
                  </p>
                </article>

                <article className="bento-surface rounded-3xl p-6 space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-plumage-botanical">
                    {t("cageBars")}
                  </span>
                  <p className="font-display text-sm sm:text-base font-semibold text-ink-primary">
                    {guide.cageRequirements.barSpacing[typedLocale]}
                  </p>
                </article>

                <article className="bento-surface rounded-3xl p-6 space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-plumage-coral">
                    {t("cagePerches")}
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed text-ink-secondary">
                    {guide.cageRequirements.materialNotes[typedLocale]}
                  </p>
                </article>

                <article className="bento-surface rounded-3xl p-6 space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    {t("cagePlacement")}
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed text-ink-secondary">
                    {guide.cageRequirements.placementTips[typedLocale]}
                  </p>
                </article>
              </div>

              {/* Почасовой режим дня */}
              <div className="bento-surface rounded-3xl p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-plumage-botanical">
                  <Clock className="h-4 w-4" />
                  <h3>{t("routineTitle")}</h3>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {guide.dailyRoutine.map((slot, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-subtle bg-jungle-canvas/65 p-5 space-y-2"
                    >
                      <span className="inline-block rounded-full bg-plumage-botanical/15 px-3 py-0.5 font-mono text-xs font-semibold text-plumage-botanical">
                        {slot.timeOfDay[typedLocale]}
                      </span>
                      <h4 className="font-display text-sm sm:text-base font-bold text-ink-primary">
                        {slot.title[typedLocale]}
                      </h4>
                      <p className="text-xs leading-relaxed text-ink-secondary">
                        {slot.description[typedLocale]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 06 • ИНТЕРАКТИВНЫЙ ЧЕК-ЛИСТ «ЧТО КУПИТЬ» */}
            <section id="checklist" className="scroll-mt-32 space-y-6">
              <div className="space-y-2">
                <p className={cn("editorial-eyebrow", palette.textClass)}>
                  {t("checklistEyebrow")}
                </p>
                <h2 className="editorial-h2 text-ink-primary">
                  {t("checklistTitle")}
                </h2>
              </div>

              <SpeciesInteractiveChecklist
                items={guide.essentialChecklist}
                locale={typedLocale}
              />
            </section>

            {/* 07 • ЧАСТЫЕ ВОПРОСЫ (FAQ) */}
            <section id="faq" className="scroll-mt-32 space-y-6">
              <div className="space-y-2">
                <p className={cn("editorial-eyebrow", palette.textClass)}>
                  {t("faqEyebrow")}
                </p>
                <h2 className="editorial-h2 text-ink-primary">
                  {t("faqTitle")}
                </h2>
              </div>

              <SpeciesFaqAccordion
                faqItems={guide.faq}
                locale={typedLocale}
              />
            </section>
          </div>
        </div>

        {/* ==================================================================
            УМНЫЙ БЛОК ВНИЗУ: АКТУАЛЬНЫЕ ПТИЦЫ ЭТОГО ВИДА ИЗ PARROTS.TS + TELEGRAM CTA
           ================================================================== */}
        <section className="mt-20 border-t border-subtle pt-16 md:mt-28 md:pt-20">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="space-y-2">
              <p className="editorial-eyebrow text-plumage-coral">
                {t("liveParrotsEyebrow")}
              </p>
              <h2 className="editorial-h2 text-ink-primary">
                {t("liveParrotsTitle")}
              </h2>
            </div>

            <MagneticButton
              variant="primary"
              size="lg"
              externalHref={speciesTelegramHref}
            >
              <TelegramIcon className="h-4 w-4" />
              <span>{t("consultSpeciesCta")}</span>
            </MagneticButton>
          </div>

          {matchingParrots.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {matchingParrots.map((parrot, idx) => (
                <ParrotShowcaseCard
                  key={parrot.id}
                  parrot={parrot}
                  index={idx}
                />
              ))}
            </div>
          ) : (
            <div className="bento-surface rounded-3xl p-8 text-center">
              <p className="mx-auto max-w-2xl text-sm sm:text-base text-ink-secondary">
                {t("noParrotsWaitlist")}
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
