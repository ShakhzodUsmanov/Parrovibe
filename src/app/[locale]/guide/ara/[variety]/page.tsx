import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Feather,
  GitFork,
  HeartHandshake,
  Sprout,
} from "lucide-react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  CinematicSpeciesHeader,
  HybridParentagePill,
} from "@/components/guide/CinematicSpeciesHeader";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { ParrotShowcaseCard } from "@/components/parrots/ParrotShowcaseCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RevealText } from "@/components/ui/RevealText";
import { buildFeedOrderLink, HOUSE_FEED_PRODUCTS } from "@/data/feed";
import {
  getMacawVarietyBySlug,
  MACAW_VARIETIES,
} from "@/data/macaw-varieties";
import { PARROT_LISTINGS } from "@/data/parrots";
import { buildTelegramLink } from "@/data/site.config";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildLocalizedPageMetadata } from "@/lib/seo";
import { formatPrice } from "@/lib/utils";

interface MacawVarietyPageProps {
  params: Promise<{ locale: string; variety: string }>;
}

/**
 * Статическая генерация всех страниц видов и гибридов Ара (`7 × 3 = 21 SSG страница`).
 */
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    MACAW_VARIETIES.map((v) => ({
      locale,
      variety: v.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: MacawVarietyPageProps): Promise<Metadata> {
  const { locale, variety } = await params;
  const activeLocale = (
    hasLocale(routing.locales, locale) ? locale : routing.defaultLocale
  ) as AppLocale;

  const item = getMacawVarietyBySlug(variety);
  if (!item) {
    return {};
  }

  return buildLocalizedPageMetadata({
    locale: activeLocale,
    pathname: `/guide/ara/${item.slug}`,
    title: `${item.name[activeLocale]} (${item.latinOrFormula})`,
    description: item.heroQuote[activeLocale],
    ogImage: item.heroImage.src,
  });
}

function VarietyScaleRow({
  label,
  score,
  colorHex,
  scoreText,
}: {
  label: string;
  score: number;
  colorHex: string;
  scoreText: string;
}) {
  const pct = Math.round((score / 5) * 100);
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3 text-xs sm:text-sm">
        <span className="font-medium text-ink-primary">{label}</span>
        <span className="font-mono font-semibold" style={{ color: colorHex }}>
          {scoreText}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: colorHex }}
        />
      </div>
    </div>
  );
}

export default async function MacawVarietyDetailPage({
  params,
}: MacawVarietyPageProps) {
  const { locale, variety } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const current = getMacawVarietyBySlug(variety);
  if (!current) {
    notFound();
  }

  setRequestLocale(locale);
  const typedLocale = locale as AppLocale;

  const tAtlas = await getTranslations({
    locale: typedLocale,
    namespace: "macawAtlas",
  });
  const tGuide = await getTranslations({
    locale: typedLocale,
    namespace: "guideDetail",
  });
  const tMetrics = await getTranslations({
    locale: typedLocale,
    namespace: "metrics",
  });
  const tSpecies = await getTranslations({
    locale: typedLocale,
    namespace: "species",
  });

  // Соседние виды Ара для циклического переключателя < ПРЕД. | СЛЕД. > в Header
  const currentIdx = MACAW_VARIETIES.findIndex((v) => v.slug === current.slug);
  const prevVariety =
    MACAW_VARIETIES[
      (currentIdx - 1 + MACAW_VARIETIES.length) % MACAW_VARIETIES.length
    ];
  const nextVariety =
    MACAW_VARIETIES[(currentIdx + 1) % MACAW_VARIETIES.length];

  const badgeText =
    current.lineage === "pure"
      ? tAtlas("pureBadge")
      : current.lineage === "hybrid_f1"
        ? tAtlas("hybridF1Badge")
        : tAtlas("hybridF2Badge");

  const [c1, c2, c3] = current.chromaticColors;

  const otherMacaws = MACAW_VARIETIES.filter((v) => v.slug !== current.slug);
  const araParrotsForSale = PARROT_LISTINGS.filter((p) => p.species === "ara");
  const araFeeds = HOUSE_FEED_PRODUCTS.filter((f) =>
    f.targetSpecies.includes("ara")
  );

  const inquiryMessages: Record<AppLocale, string> = {
    ru: `Здравствуйте, ParroVibe! Изучил монографию «${current.name.ru}» на parrovibe.uz. Интересует наличие или предзаказ ручного птенца этого вида.`,
    uz: `Assalomu alaykum, ParroVibe! parrovibe.uz saytidagi «${current.name.uz}» sahifasini o‘qib chiqdim. Shu turdagi qo‘lda boqilgan polaponlar bo‘yicha ma’lumot olmoqchiman.`,
    en: `Hello ParroVibe! I just read the "${current.name.en}" monograph on parrovibe.uz and would like to inquire about hand-reared fledgling availability.`,
  };
  const telegramHref = buildTelegramLink(inquiryMessages[typedLocale]);

  return (
    <main className="relative overflow-x-clip pb-24">
      {/* ====================================================================
          ПОЛНОЭКРАННЫЙ КИНЕМАТОГРАФИЧНЫЙ HEADER ВИДА / ГИБРИДА АРА
         ==================================================================== */}
      <CinematicSpeciesHeader
        indexNumber={current.indexNumber}
        totalCount={`0${MACAW_VARIETIES.length}`}
        displayWord={current.displayWord}
        chromaticColors={current.chromaticColors}
        badgeText={badgeText}
        latinOrFormula={current.latinOrFormula}
        headline={current.heroHeadline[typedLocale]}
        quote={current.heroQuote[typedLocale]}
        imageSrc={current.heroImage.src}
        imageAlt={current.heroImage.alt[typedLocale]}
        imageFormatHint={current.heroImage.formatHint}
        breadcrumbs={[
          { label: tGuide("breadcrumbHome"), href: "/" },
          { label: tGuide("breadcrumbHub"), href: "/guide" },
          { label: tSpecies("ara"), href: "/guide/ara" },
          { label: current.shortName[typedLocale] },
        ]}
        backLink={{
          label: tAtlas("backToAraHub"),
          href: "/guide/ara",
        }}
        parentageSlot={
          current.parentage ? (
            <HybridParentagePill
              label={tAtlas("parentCrossLabel")}
              parentAName={current.parentage.parentAName[typedLocale]}
              parentAHref={`/guide/ara/${current.parentage.parentASlug}`}
              parentBName={current.parentage.parentBName[typedLocale]}
              parentBHref={`/guide/ara/${current.parentage.parentBSlug}`}
            />
          ) : undefined
        }
        prevLink={{
          label: tAtlas("prevVariety"),
          shortTitle: prevVariety.shortName[typedLocale],
          href: `/guide/ara/${prevVariety.slug}`,
        }}
        nextLink={{
          label: tAtlas("nextVariety"),
          shortTitle: nextVariety.shortName[typedLocale],
          href: `/guide/ara/${nextVariety.slug}`,
        }}
        scrollTargetId="variety-dossier"
        scrollLabel={tAtlas("scrollDossier")}
        stats={[
          {
            label: tAtlas("lengthLabel"),
            value: current.bodyLength[typedLocale],
          },
          {
            label: tMetrics("wingspan"),
            value: current.wingspan[typedLocale],
          },
          {
            label: tMetrics("weight"),
            value: current.weight[typedLocale],
          },
          {
            label: tMetrics("lifespan"),
            value: current.lifespan[typedLocale],
          },
        ]}
      />

      {/* ====================================================================
          СОДЕРЖАНИЕ МОНОГРАФИИ ВИДА / ГИБРИДА АРА
         ==================================================================== */}
      <div
        id="variety-dossier"
        className="mx-auto max-w-7xl space-y-20 px-5 pt-16 sm:px-8 md:pt-24 xl:px-14"
      >
        {/* 01 • ВИЗУАЛЬНЫЙ ПАСПОРТ ОПЕРЕНИЯ, ГЕНЕТИКА (ДЛЯ ГИБРИДОВ) И ШКАЛЫ */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="editorial-eyebrow" style={{ color: c1 }}>
                {tAtlas("plumageIdEyebrow")}
              </p>
              <RevealText
                as="h2"
                text={tAtlas("plumageIdTitle")}
                mode="words"
                className="editorial-h2 text-ink-primary"
              />
              <p className="font-mono text-xs text-ink-muted">
                {current.originOrBreeding[typedLocale]}
              </p>
            </div>

            <div className="bento-surface rounded-3xl p-6 sm:p-8 space-y-4">
              {current.plumageSignature.map((marker, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 border-b border-subtle pb-4 last:border-b-0 last:pb-0"
                >
                  <span
                    className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold text-[#06110D]"
                    style={{
                      backgroundColor: current.chromaticColors[idx % 3],
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-ink-primary/90 sm:text-base">
                    {marker[typedLocale]}
                  </p>
                </div>
              ))}
            </div>

            {/* Специальная карточка генетического древа для гибридных Ара */}
            {current.parentage ? (
              <div className="rounded-3xl border border-plumage-coral/35 bg-gradient-to-br from-[#1C2A21] via-[#0D1F18] to-[#07130E] p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-plumage-coral">
                    <GitFork className="h-4 w-4" />
                    <span>{tAtlas("geneticsCardEyebrow")}</span>
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-0.5 font-mono text-[11px] text-ink-primary">
                    {current.parentage.generationBadge}
                  </span>
                </div>

                <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-11">
                  <Link
                    href={`/guide/ara/${current.parentage.parentASlug}`}
                    className="group rounded-2xl border border-subtle bg-jungle-canvas/75 p-4 transition-colors hover:border-plumage-turquoise/60 sm:col-span-5"
                  >
                    <span className="block font-mono text-[10px] uppercase text-ink-muted">
                      {tAtlas("geneticsParentA")}
                    </span>
                    <span className="mt-1 flex items-center justify-between font-display text-sm font-bold text-ink-primary group-hover:text-plumage-turquoise">
                      <span>{current.parentage.parentAName[typedLocale]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>

                  <div className="text-center font-mono text-lg font-bold text-plumage-coral sm:col-span-1">
                    ×
                  </div>

                  <Link
                    href={`/guide/ara/${current.parentage.parentBSlug}`}
                    className="group rounded-2xl border border-subtle bg-jungle-canvas/75 p-4 transition-colors hover:border-plumage-coral/60 sm:col-span-5"
                  >
                    <span className="block font-mono text-[10px] uppercase text-ink-muted">
                      {tAtlas("geneticsParentB")}
                    </span>
                    <span className="mt-1 flex items-center justify-between font-display text-sm font-bold text-ink-primary group-hover:text-plumage-coral">
                      <span>{current.parentage.parentBName[typedLocale]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-ink-secondary">
                  {current.parentage.geneticsNote[typedLocale]}
                </p>
              </div>
            ) : null}
          </div>

          {/* Правая колонка: Визуальные шкалы характеристик в цветах оперения вида */}
          <div className="lg:col-span-5 bento-surface rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-subtle pb-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-secondary">
                <Feather className="h-4 w-4" style={{ color: c1 }} />
                <span>{current.latinOrFormula}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: c1 }}
                />
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: c2 }}
                />
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: c3 }}
                />
              </span>
            </div>

            <div className="space-y-5">
              <VarietyScaleRow
                label={tAtlas("gentlenessLabel")}
                score={current.gentlenessScore}
                colorHex={c1}
                scoreText={tGuide("outOfFive", {
                  value: current.gentlenessScore,
                })}
              />
              <VarietyScaleRow
                label={tGuide("scaleSpeech")}
                score={current.talkingAbility}
                colorHex={c2}
                scoreText={tGuide("outOfFive", {
                  value: current.talkingAbility,
                })}
              />
              <VarietyScaleRow
                label={tGuide("scaleNoise")}
                score={current.noiseLevel}
                colorHex={c3}
                scoreText={tGuide("outOfFive", {
                  value: current.noiseLevel,
                })}
              />
              <VarietyScaleRow
                label={tAtlas("spaceReqLabel")}
                score={current.spaceRequirement}
                colorHex={c1}
                scoreText={tGuide("outOfFive", {
                  value: current.spaceRequirement,
                })}
              />
            </div>

            <div className="pt-2">
              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-plumage-coral px-6 py-3.5 text-xs sm:text-sm font-semibold text-ink-primary shadow-coral-glow transition-colors hover:bg-plumage-coral-hover"
              >
                <TelegramIcon className="h-4 w-4 shrink-0" />
                <span>{tAtlas("inquireVarietyCta")}</span>
              </a>
            </div>
          </div>
        </section>

        {/* 02 • ТЕМПЕРАМЕНТ И КОМУ ПОДОЙДЕТ */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 bento-surface rounded-3xl p-7 sm:p-9 space-y-4">
            <p className="editorial-eyebrow" style={{ color: c2 }}>
              {tAtlas("temperamentEyebrow")}
            </p>
            <h2 className="editorial-h2 text-ink-primary">
              {tAtlas("temperamentTitle")}
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base md:text-lg">
              {current.temperamentDeepDive[typedLocale]}
            </p>
          </div>

          <div className="lg:col-span-4 rounded-3xl border border-plumage-botanical/30 bg-gradient-to-br from-[#122D21] to-[#081610] p-7 sm:p-8 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-plumage-botanical">
                <HeartHandshake className="h-4 w-4" />
                <span>{tAtlas("idealOwnerLabel")}</span>
              </span>
              <p className="text-sm sm:text-base leading-relaxed text-ink-primary/92">
                {current.idealOwnerProfile[typedLocale]}
              </p>
            </div>

            <div className="border-t border-subtle pt-4 font-mono text-xs text-ink-muted">
              {tMetrics("lifespan")}:{" "}
              <span className="text-ink-primary font-semibold">
                {current.lifespan[typedLocale]}
              </span>
            </div>
          </div>
        </section>

        {/* 03 • ОСОБЕННОСТИ ПИТАНИЯ + СВЯЗКА С ОБЩИМ РАЗДЕЛОМ РОДА АРА И КОРМОМ PARROVIBE */}
        <section className="space-y-6">
          <div className="space-y-2">
            <p className="editorial-eyebrow text-plumage-botanical">
              {tAtlas("careSpecificsEyebrow")}
            </p>
            <h2 className="editorial-h2 text-ink-primary">
              {tAtlas("careSpecificsTitle")}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 bento-surface rounded-3xl p-7 sm:p-9 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-plumage-botanical/12 px-3.5 py-1 font-mono text-xs text-plumage-botanical">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>ParroVibe Avian Husbandry</span>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-ink-primary/90">
                  {current.dietAndCareSpecifics[typedLocale]}
                </p>
              </div>

              <div className="rounded-2xl border border-subtle bg-jungle-canvas/70 p-5 space-y-3">
                <p className="text-xs sm:text-sm leading-relaxed text-ink-secondary">
                  {tAtlas("fullAraCareNote")}
                </p>
                <Link
                  href="/guide/ara#overview"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-plumage-turquoise hover:underline underline-offset-4"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{tAtlas("goToGeneralAraCare")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Рекомендованные купажи корма ParroVibe для крупных Ара */}
            <div className="lg:col-span-5 rounded-3xl border border-plumage-botanical/30 bg-[#0B2017]/90 p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-plumage-botanical">
                  <Sprout className="h-4 w-4" />
                  <span>ParroVibe Reserve</span>
                </span>
                <Link
                  href="/services#house-feed"
                  className="font-mono text-xs text-ink-secondary hover:text-ink-primary"
                >
                  /services →
                </Link>
              </div>

              <div className="space-y-3">
                {araFeeds.map((feed) => (
                  <div
                    key={feed.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-subtle bg-jungle-canvas/75 p-3.5"
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] text-plumage-botanical">
                        {feed.badge[typedLocale]}
                      </span>
                      <p className="truncate font-display text-xs sm:text-sm font-bold text-ink-primary">
                        {feed.name[typedLocale]}
                      </p>
                      <span className="editorial-price text-xs text-ink-secondary">
                        {formatPrice(feed.price, feed.currency, typedLocale)}
                      </span>
                    </div>

                    <a
                      href={buildFeedOrderLink(feed, typedLocale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={feed.name[typedLocale]}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-plumage-coral/20 text-plumage-coral transition-colors hover:bg-plumage-coral hover:text-ink-primary"
                    >
                      <TelegramIcon className="h-4 w-4" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 • ПОПУГАИ АРА В ПРОДАЖЕ В ВИТРИНЕ PARROVIBE */}
        {araParrotsForSale.length > 0 ? (
          <section className="border-t border-subtle pt-16">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="editorial-eyebrow text-plumage-coral">
                  {tGuide("liveParrotsEyebrow")}
                </p>
                <h2 className="editorial-h2 text-ink-primary">
                  {tGuide("liveParrotsTitle")}
                </h2>
              </div>

              <MagneticButton
                variant="primary"
                size="md"
                externalHref={telegramHref}
              >
                <TelegramIcon className="h-4 w-4" />
                <span>{tAtlas("inquireVarietyCta")}</span>
              </MagneticButton>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {araParrotsForSale.map((parrot, idx) => (
                <ParrotShowcaseCard
                  key={parrot.id}
                  parrot={parrot}
                  index={idx}
                />
              ))}
            </div>
          </section>
        ) : null}

        {/* 05 • ДРУГИЕ ВИДЫ И ГИБРИДЫ АРА В АТЛАСЕ */}
        <section className="border-t border-subtle pt-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="editorial-eyebrow text-plumage-turquoise">
                {tAtlas("otherMacawsEyebrow")}
              </p>
              <h2 className="editorial-h2 text-ink-primary">
                {tAtlas("otherMacawsTitle")}
              </h2>
            </div>

            <MagneticButton variant="glass" size="md" href="/guide/ara">
              <span>{tAtlas("backToAraHub")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherMacaws.map((item) => (
              <Link
                key={item.id}
                href={`/guide/ara/${item.slug}`}
                className="group bento-surface flex flex-col justify-between overflow-hidden rounded-3xl p-4 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="space-y-3">
                  <MediaFrame
                    src={item.heroImage.src}
                    alt={item.heroImage.alt[typedLocale]}
                    aspectRatio="16:9"
                    formatHint={item.heroImage.formatHint}
                    accent={item.themeAccent}
                    badge={item.indexNumber}
                    compactPlaceholder
                    className="rounded-2xl"
                    imageClassName="object-cover object-[72%_center]"
                  />

                  <div className="px-1">
                    <span className="font-mono text-[10px] italic text-ink-muted">
                      {item.latinOrFormula}
                    </span>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-ink-primary transition-colors group-hover:text-plumage-botanical">
                      {item.name[typedLocale]}
                    </h3>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-subtle px-1 pt-3 font-mono text-xs text-plumage-botanical">
                  <span>{tAtlas("openVarietyCta")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
