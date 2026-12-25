import {
  ArrowUpRight,
  BookOpen,
  Camera,
  CheckCircle2,
  Feather,
  HeartHandshake,
  Sprout,
} from "lucide-react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CinematicSpeciesHeader } from "@/components/guide/CinematicSpeciesHeader";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { ParrotShowcaseCard } from "@/components/parrots/ParrotShowcaseCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RevealText } from "@/components/ui/RevealText";
import { buildFeedOrderLink, HOUSE_FEED_PRODUCTS } from "@/data/feed";
import {
  getJacoVarietyBySlug,
  JACO_VARIETIES,
} from "@/data/jaco-varieties";
import { PARROT_LISTINGS } from "@/data/parrots";
import { buildTelegramLink } from "@/data/site.config";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildLocalizedPageMetadata } from "@/lib/seo";
import { formatPrice } from "@/lib/utils";

interface JacoVarietyPageProps {
  params: Promise<{ locale: string; variety: string }>;
}

/**
 * Статическая генерация всех страниц видов и линий Жако (`3 × 3 = 9 SSG страниц`).
 */
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    JACO_VARIETIES.map((v) => ({
      locale,
      variety: v.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: JacoVarietyPageProps): Promise<Metadata> {
  const { locale, variety } = await params;
  const activeLocale = (
    hasLocale(routing.locales, locale) ? locale : routing.defaultLocale
  ) as AppLocale;

  const item = getJacoVarietyBySlug(variety);
  if (!item) {
    return {};
  }

  return buildLocalizedPageMetadata({
    locale: activeLocale,
    pathname: `/guide/jaco/${item.slug}`,
    title: `${item.name[activeLocale]} (${item.latinOrLineage})`,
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
        <span
          className="font-mono font-semibold tabular-nums"
          style={{ color: colorHex }}
        >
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

export default async function JacoVarietyDetailPage({
  params,
}: JacoVarietyPageProps) {
  const { locale, variety } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const current = getJacoVarietyBySlug(variety);
  if (!current) {
    notFound();
  }

  setRequestLocale(locale);
  const typedLocale = locale as AppLocale;

  const tJaco = await getTranslations({
    locale: typedLocale,
    namespace: "jacoAtlas",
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

  const currentIdx = JACO_VARIETIES.findIndex((v) => v.slug === current.slug);
  const prevVariety =
    JACO_VARIETIES[
      (currentIdx - 1 + JACO_VARIETIES.length) % JACO_VARIETIES.length
    ];
  const nextVariety =
    JACO_VARIETIES[(currentIdx + 1) % JACO_VARIETIES.length];

  const badgeText =
    current.taxonomyType === "wild_species"
      ? tJaco("wildSpeciesBadge")
      : tJaco("rareMutationBadge");

  const [c1, c2, c3] = current.chromaticColors;

  const otherJacos = JACO_VARIETIES.filter((v) => v.slug !== current.slug);
  const jacoParrotsForSale = PARROT_LISTINGS.filter(
    (p) => p.species === "jaco"
  );
  const jacoFeeds = HOUSE_FEED_PRODUCTS.filter((f) =>
    f.targetSpecies.includes("jaco")
  );

  const inquiryMessages: Record<AppLocale, string> = {
    ru: `Здравствуйте, ParroVibe! Изучил страницу «${current.name.ru}» (${current.latinOrLineage}) на parrovibe.uz. Интересует наличие или предзаказ ручного птенца жако.`,
    uz: `Assalomu alaykum, ParroVibe! parrovibe.uz saytidagi «${current.name.uz}» (${current.latinOrLineage}) sahifasini o‘qib chiqdim. Qo‘lda boqilgan jako polaponlari bo‘yicha ma’lumot olmoqchiman.`,
    en: `Hello ParroVibe! I just read the "${current.name.en}" (${current.latinOrLineage}) monograph on parrovibe.uz and would like to inquire about hand-reared African Grey availability.`,
  };
  const telegramHref = buildTelegramLink(inquiryMessages[typedLocale]);

  return (
    <main className="relative overflow-x-clip pb-24">
      {/* ====================================================================
          ПОЛНОЭКРАННЫЙ КИНЕМАТОГРАФИЧНЫЙ HEADER ВИДА / ЛИНИИ ЖАКО
         ==================================================================== */}
      <CinematicSpeciesHeader
        indexNumber={current.indexNumber}
        totalCount={`0${JACO_VARIETIES.length}`}
        displayWord={current.displayWord}
        chromaticColors={current.chromaticColors}
        badgeText={badgeText}
        latinOrFormula={current.latinOrLineage}
        headline={current.heroHeadline[typedLocale]}
        quote={current.heroQuote[typedLocale]}
        imageSrc={current.heroImage.src}
        imageAlt={current.heroImage.alt[typedLocale]}
        imageFormatHint={current.heroImage.formatHint}
        breadcrumbs={[
          { label: tGuide("breadcrumbHome"), href: "/" },
          { label: tGuide("breadcrumbHub"), href: "/guide" },
          { label: tSpecies("jaco"), href: "/guide/jaco" },
          { label: current.shortName[typedLocale] },
        ]}
        backLink={{
          label: tJaco("backToJacoHub"),
          href: "/guide/jaco",
        }}
        prevLink={{
          label: tJaco("prevVariety"),
          shortTitle: prevVariety.shortName[typedLocale],
          href: `/guide/jaco/${prevVariety.slug}`,
        }}
        nextLink={{
          label: tJaco("nextVariety"),
          shortTitle: nextVariety.shortName[typedLocale],
          href: `/guide/jaco/${nextVariety.slug}`,
        }}
        scrollTargetId="jaco-variety-dossier"
        scrollLabel={tJaco("scrollDossier")}
        stats={[
          {
            label: tJaco("lengthLabel"),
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
          СОДЕРЖАНИЕ МОНОГРАФИИ ВИДА / СЕЛЕКЦИОННОЙ ЛИНИИ ЖАКО
         ==================================================================== */}
      <div
        id="jaco-variety-dossier"
        className="mx-auto max-w-7xl space-y-20 px-5 pt-16 sm:px-8 md:pt-24 xl:px-14"
      >
        {/* 01 • ВИЗУАЛЬНЫЙ ПАСПОРТ ОПЕРЕНИЯ, ПОЛЕВЫЕ МАРКЕРЫ И КОГНИТИВНЫЕ ШКАЛЫ */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <p className="editorial-eyebrow" style={{ color: c1 }}>
                {tJaco("plumageIdEyebrow")}
              </p>
              <RevealText
                as="h2"
                text={tJaco("plumageIdTitle")}
                mode="words"
                className="editorial-h2 text-ink-primary"
              />
              <p className="font-mono text-xs text-ink-muted">
                {current.originOrHistory[typedLocale]}
              </p>
            </div>

            {/* 4 диагностических признака вида */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-subtle bg-jungle-card/85 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  {tJaco("colPlumage")}
                </span>
                <p className="mt-1 text-xs font-medium leading-relaxed text-ink-primary sm:text-sm">
                  {current.markers.plumageTone[typedLocale]}
                </p>
              </div>

              <div className="rounded-2xl border border-subtle bg-jungle-card/85 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  {tJaco("colBeak")}
                </span>
                <p className="mt-1 text-xs font-medium leading-relaxed text-ink-primary sm:text-sm">
                  {current.markers.beakSignature[typedLocale]}
                </p>
              </div>

              <div className="rounded-2xl border border-subtle bg-jungle-card/85 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  {tJaco("colTail")}
                </span>
                <p className="mt-1 text-xs font-medium leading-relaxed text-ink-primary sm:text-sm">
                  {current.markers.tailColor[typedLocale]}
                </p>
              </div>

              <div className="rounded-2xl border border-subtle bg-jungle-card/85 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  {tJaco("colIrisMaturity")}
                </span>
                <p className="mt-1 text-xs font-medium leading-relaxed text-ink-primary sm:text-sm">
                  {current.markers.irisAndMaturity[typedLocale]}
                </p>
              </div>
            </div>

            <div className="bento-surface space-y-4 rounded-3xl p-6 sm:p-8">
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
          </div>

          {/* Правая колонка: 4 шкалы интеллекта, речи и темперамента */}
          <div className="bento-surface space-y-6 rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-subtle pb-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-secondary">
                <Feather className="h-4 w-4" style={{ color: c1 }} />
                <span>{current.latinOrLineage}</span>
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
                label={tJaco("speechMasteryLabel")}
                score={current.speechMasteryScore}
                colorHex={c1}
                scoreText={tGuide("outOfFive", {
                  value: current.speechMasteryScore,
                })}
              />
              <VarietyScaleRow
                label={tJaco("emotionalStabilityLabel")}
                score={current.emotionalStabilityScore}
                colorHex={c2}
                scoreText={tGuide("outOfFive", {
                  value: current.emotionalStabilityScore,
                })}
              />
              <VarietyScaleRow
                label={tJaco("empathyLabel")}
                score={current.empathyScore}
                colorHex={c3}
                scoreText={tGuide("outOfFive", {
                  value: current.empathyScore,
                })}
              />
              <VarietyScaleRow
                label={tGuide("scaleNoise")}
                score={current.noiseLevel}
                colorHex={c1}
                scoreText={tGuide("outOfFive", {
                  value: current.noiseLevel,
                })}
              />
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F4F7F5] px-6 py-3.5 text-xs font-semibold text-[#06110D] transition-colors hover:bg-[#E2EAE5] sm:text-sm"
              >
                <TelegramIcon className="h-4 w-4 shrink-0" />
                <span>{tJaco("inquireVarietyCta")}</span>
              </a>

              <Link
                href="/guide/jaco#jaco-gallery"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.1] bg-[#0C1C16] px-6 py-3 text-xs font-medium text-ink-secondary transition-colors hover:text-ink-primary"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>{tJaco("jumpToGalleryBtn")}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 02 • ИНТЕЛЛЕКТ, РЕЧЬ И КОМУ ПОДОЙДЕТ */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="bento-surface space-y-4 rounded-3xl p-7 sm:p-9 lg:col-span-8">
            <p className="editorial-eyebrow" style={{ color: c1 }}>
              {tJaco("temperamentEyebrow")}
            </p>
            <h2 className="editorial-h2 text-ink-primary">
              {tJaco("temperamentTitle")}
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base md:text-lg">
              {current.temperamentDeepDive[typedLocale]}
            </p>
          </div>

          <div className="flex flex-col justify-between space-y-4 rounded-3xl border border-plumage-botanical/30 bg-gradient-to-br from-[#122D21] to-[#081610] p-7 sm:p-8 lg:col-span-4">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-plumage-botanical">
                <HeartHandshake className="h-4 w-4" />
                <span>{tJaco("idealOwnerLabel")}</span>
              </span>
              <p className="text-sm leading-relaxed text-ink-primary/92 sm:text-base">
                {current.idealOwnerProfile[typedLocale]}
              </p>
            </div>

            <div className="border-t border-subtle pt-4 font-mono text-xs text-ink-muted">
              {tMetrics("lifespan")}:{" "}
              <span className="font-semibold text-ink-primary">
                {current.lifespan[typedLocale]}
              </span>
            </div>
          </div>
        </section>

        {/* 03 • КАЛЬЦИЕВО-ВИТАМИННЫЙ БАЛАНС + КОРМ PARROVIBE */}
        <section className="space-y-6">
          <div className="space-y-2">
            <p className="editorial-eyebrow text-plumage-botanical">
              {tJaco("careSpecificsEyebrow")}
            </p>
            <h2 className="editorial-h2 text-ink-primary">
              {tJaco("careSpecificsTitle")}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="bento-surface flex flex-col justify-between space-y-6 rounded-3xl p-7 sm:p-9 lg:col-span-7">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-plumage-botanical/12 px-3.5 py-1 font-mono text-xs text-plumage-botanical">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>ParroVibe Avian Husbandry</span>
                </div>
                <p className="text-sm leading-relaxed text-ink-primary/90 sm:text-base">
                  {current.dietAndCareSpecifics[typedLocale]}
                </p>
              </div>

              <div className="space-y-3 rounded-2xl border border-subtle bg-jungle-canvas/70 p-5">
                <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  {tJaco("fullJacoCareNote")}
                </p>
                <Link
                  href="/guide/jaco#overview"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-plumage-botanical underline-offset-4 hover:underline"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{tJaco("goToGeneralJacoCare")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="space-y-4 rounded-3xl border border-plumage-botanical/30 bg-[#0B2017]/90 p-6 sm:p-7 lg:col-span-5">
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
                {jacoFeeds.map((feed) => (
                  <div
                    key={feed.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-subtle bg-jungle-canvas/75 p-3.5"
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] text-plumage-botanical">
                        {feed.badge[typedLocale]}
                      </span>
                      <p className="truncate font-display text-xs font-bold text-ink-primary sm:text-sm">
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

        {/* 04 • ЖАКО В ВИТРИНЕ ПИТОМНИКА PARROVIBE */}
        {jacoParrotsForSale.length > 0 ? (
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
                <span>{tJaco("inquireVarietyCta")}</span>
              </MagneticButton>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {jacoParrotsForSale.map((parrot, idx) => (
                <ParrotShowcaseCard
                  key={parrot.id}
                  parrot={parrot}
                  index={idx}
                />
              ))}
            </div>
          </section>
        ) : null}

        {/* 05 • ДРУГИЕ ПРЕДСТАВИТЕЛИ ЖАКО */}
        <section className="border-t border-subtle pt-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="editorial-eyebrow text-plumage-coral">
                {tJaco("otherJacosEyebrow")}
              </p>
              <h2 className="editorial-h2 text-ink-primary">
                {tJaco("otherJacosTitle")}
              </h2>
            </div>

            <MagneticButton variant="glass" size="md" href="/guide/jaco">
              <span>{tJaco("backToJacoHub")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {otherJacos.map((item) => (
              <Link
                key={item.id}
                href={`/guide/jaco/${item.slug}`}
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
                      {item.latinOrLineage}
                    </span>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-ink-primary transition-colors group-hover:text-plumage-botanical">
                      {item.name[typedLocale]}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-ink-secondary">
                      {item.heroQuote[typedLocale]}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-subtle px-1 pt-3 font-mono text-xs text-plumage-botanical">
                  <span>{tJaco("openVarietyCta")}</span>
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
