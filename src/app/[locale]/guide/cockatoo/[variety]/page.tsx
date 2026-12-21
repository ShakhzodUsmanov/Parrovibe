import {
  ArrowUpRight,
  BookOpen,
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
import {
  COCKATOO_VARIETIES,
  getCockatooGroupMeta,
  getCockatooVarietyBySlug,
} from "@/data/cockatoo-varieties";
import { buildFeedOrderLink, HOUSE_FEED_PRODUCTS } from "@/data/feed";
import { PARROT_LISTINGS } from "@/data/parrots";
import { buildTelegramLink } from "@/data/site.config";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildLocalizedPageMetadata } from "@/lib/seo";
import { formatPrice } from "@/lib/utils";

interface CockatooVarietyPageProps {
  params: Promise<{ locale: string; variety: string }>;
}

/**
 * Статическая генерация всех страниц видов семейства Какаду (`15 × 3 = 45 SSG страниц`).
 */
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    COCKATOO_VARIETIES.map((v) => ({
      locale,
      variety: v.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: CockatooVarietyPageProps): Promise<Metadata> {
  const { locale, variety } = await params;
  const activeLocale = (
    hasLocale(routing.locales, locale) ? locale : routing.defaultLocale
  ) as AppLocale;

  const item = getCockatooVarietyBySlug(variety);
  if (!item) {
    return {};
  }

  return {
    ...buildLocalizedPageMetadata({
      locale: activeLocale,
      pathname: `/guide/cockatoo/${item.slug}`,
      title: `${item.name[activeLocale]} (${item.latinName})`,
      description: item.heroQuote[activeLocale],
    }),
    keywords: item.searchTags[activeLocale],
  };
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

export default async function CockatooVarietyDetailPage({
  params,
}: CockatooVarietyPageProps) {
  const { locale, variety } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const current = getCockatooVarietyBySlug(variety);
  if (!current) {
    notFound();
  }

  setRequestLocale(locale);
  const typedLocale = locale as AppLocale;

  const tCockatoo = await getTranslations({
    locale: typedLocale,
    namespace: "cockatooAtlas",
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

  const currentIdx = COCKATOO_VARIETIES.findIndex(
    (v) => v.slug === current.slug
  );
  const prevVariety =
    COCKATOO_VARIETIES[
      (currentIdx - 1 + COCKATOO_VARIETIES.length) % COCKATOO_VARIETIES.length
    ];
  const nextVariety =
    COCKATOO_VARIETIES[(currentIdx + 1) % COCKATOO_VARIETIES.length];

  const groupMeta = getCockatooGroupMeta(current.groupId);
  const badgeText = groupMeta
    ? `${groupMeta.romanIndex} • ${groupMeta.taxonomyLabel}`
    : current.latinName;

  const [c1, c2, c3] = current.chromaticColors;

  // Сначала рекомендуем виды из той же таксономической группы, затем соседние виды семейства
  const sameGroupOthers = COCKATOO_VARIETIES.filter(
    (v) => v.groupId === current.groupId && v.slug !== current.slug
  );
  const adjacentOthers = COCKATOO_VARIETIES.filter(
    (v) => v.groupId !== current.groupId
  );
  const relatedCockatoos = [...sameGroupOthers, ...adjacentOthers].slice(0, 6);

  const cockatooParrotsForSale = PARROT_LISTINGS.filter(
    (p) => p.species === "cockatoo"
  );
  const cockatooFeeds = HOUSE_FEED_PRODUCTS.filter((f) =>
    f.targetSpecies.includes("cockatoo")
  );

  const inquiryMessages: Record<AppLocale, string> = {
    ru: `Здравствуйте, ParroVibe! Изучил страницу «${current.name.ru}» (${current.latinName}) на parrovibe.uz. Хочу проконсультироваться по содержанию и доступным птенцам какаду.`,
    uz: `Assalomu alaykum, ParroVibe! parrovibe.uz saytidagi «${current.name.uz}» (${current.latinName}) sahifasini o‘qib chiqdim. Parvarish va mavjud kakadu polaponlari haqida maslahat olmoqchiman.`,
    en: `Hello ParroVibe! I just read the "${current.name.en}" (${current.latinName}) monograph on parrovibe.uz and would like to consult on husbandry and fledgling availability.`,
  };
  const telegramHref = buildTelegramLink(inquiryMessages[typedLocale]);

  const subspeciesSectionTitle =
    current.subspeciesMode === "mutations"
      ? tCockatoo("mutationsSectionTitle")
      : tCockatoo("subspeciesSectionTitle");

  return (
    <main className="relative overflow-x-clip pb-24">
      {/* ====================================================================
          ПОЛНОЭКРАННЫЙ КИНЕМАТОГРАФИЧНЫЙ HEADER ВИДА КАКАДУ
         ==================================================================== */}
      <CinematicSpeciesHeader
        indexNumber={current.indexNumber}
        totalCount={`${COCKATOO_VARIETIES.length}`}
        displayWord={current.displayWord}
        chromaticColors={current.chromaticColors}
        badgeText={badgeText}
        latinOrFormula={current.latinName}
        headline={current.heroHeadline[typedLocale]}
        quote={current.heroQuote[typedLocale]}
        imageSrc={current.heroImage.src}
        imageAlt={current.heroImage.alt[typedLocale]}
        imageFormatHint={current.heroImage.formatHint}
        breadcrumbs={[
          { label: tGuide("breadcrumbHome"), href: "/" },
          { label: tGuide("breadcrumbHub"), href: "/guide" },
          { label: tSpecies("cockatoo"), href: "/guide/cockatoo" },
          { label: current.shortName[typedLocale] },
        ]}
        backLink={{
          label: tCockatoo("backToCockatooHub"),
          href: "/guide/cockatoo",
        }}
        prevLink={{
          label: tCockatoo("prevVariety"),
          shortTitle: prevVariety.shortName[typedLocale],
          href: `/guide/cockatoo/${prevVariety.slug}`,
        }}
        nextLink={{
          label: tCockatoo("nextVariety"),
          shortTitle: nextVariety.shortName[typedLocale],
          href: `/guide/cockatoo/${nextVariety.slug}`,
        }}
        scrollTargetId="cockatoo-variety-dossier"
        scrollLabel={tCockatoo("scrollDossier")}
        stats={[
          {
            label: tCockatoo("lengthLabel"),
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
          СОДЕРЖАНИЕ МОНОГРАФИИ ВИДА КАКАДУ
         ==================================================================== */}
      <div
        id="cockatoo-variety-dossier"
        className="mx-auto max-w-7xl space-y-20 px-5 pt-16 sm:px-8 md:pt-24 xl:px-14"
      >
        {/* 01 • ТАКСОНОМИЯ, СИНОНИМЫ, СТАТУС МСОП/CITES, ПРИЗНАКИ И ПОДВИДЫ */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <p className="editorial-eyebrow" style={{ color: c1 }}>
                {tCockatoo("plumageIdEyebrow")}
              </p>
              <RevealText
                as="h2"
                text={tCockatoo("plumageIdTitle")}
                mode="words"
                className="editorial-h2 text-ink-primary"
              />
              {groupMeta ? (
                <p className="font-mono text-xs text-ink-muted">
                  {groupMeta.title[typedLocale]} ({groupMeta.taxonomyLabel})
                </p>
              ) : null}
            </div>

            {/* 4 штатные информационные плитки: Синонимы, Группа, Ареал, Статус МСОП/CITES */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-subtle bg-jungle-card/85 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  {tCockatoo("synonymsLabel")}
                </span>
                <p className="mt-1 text-xs font-medium leading-relaxed text-ink-primary sm:text-sm">
                  {current.synonyms[typedLocale]}
                </p>
              </div>

              <div className="rounded-2xl border border-subtle bg-jungle-card/85 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  {tCockatoo("conservationLabel")}
                </span>
                <p className="mt-1 text-xs font-medium leading-relaxed text-ink-primary sm:text-sm">
                  {current.conservationStatus[typedLocale]}
                </p>
              </div>

              <div className="rounded-2xl border border-subtle bg-jungle-card/85 p-4 sm:col-span-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  {tCockatoo("originLabel")}
                </span>
                <p className="mt-1 text-xs font-medium leading-relaxed text-ink-primary sm:text-sm">
                  {current.originRegion[typedLocale]}
                </p>
              </div>
            </div>

            {/* Визуальный паспорт (3 морфологических маркера) */}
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

            {/* Информационный блок: Подвиды / Монотипичный статус / Цветовые мутации */}
            <div className="bento-surface space-y-5 rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-subtle pb-4">
                <h3 className="font-display text-lg font-bold text-ink-primary sm:text-xl">
                  {subspeciesSectionTitle}
                </h3>
                <span className="rounded-full border border-plumage-botanical/35 bg-plumage-botanical/10 px-3 py-1 font-mono text-[11px] font-semibold text-plumage-botanical">
                  {current.isMonotypic
                    ? tCockatoo("monotypicCardNote")
                    : tCockatoo("subspeciesCountBadge", {
                        count: current.subspeciesList.length,
                      })}
                </span>
              </div>

              <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                {current.subspeciesOverview[typedLocale]}
              </p>

              {current.subspeciesList.length > 0 ? (
                <div className="space-y-3">
                  {current.subspeciesList.map((sub) => (
                    <div
                      key={sub.taxonOrMutation}
                      className="rounded-2xl border border-subtle bg-jungle-canvas/70 p-4 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-display text-sm font-bold text-ink-primary">
                          {sub.commonTitle[typedLocale]}
                        </span>
                        <span className="font-mono text-xs italic text-plumage-botanical">
                          {sub.taxonOrMutation}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                        {sub.notes[typedLocale]}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}

              {/* Теги обиходных названий и латыни */}
              <div className="flex flex-wrap items-center gap-1.5 border-t border-subtle pt-4">
                {current.searchTags[typedLocale].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-subtle bg-jungle-canvas/80 px-2.5 py-0.5 font-mono text-[10px] text-ink-muted"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Правая колонка: 4 честные шкалы громкости, сложности, социальности и речи */}
          <div className="bento-surface space-y-6 rounded-3xl p-6 sm:p-8 lg:col-span-5 lg:sticky lg:top-28">
            <div className="flex items-center justify-between border-b border-subtle pb-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-secondary">
                <Feather className="h-4 w-4" style={{ color: c1 }} />
                <span>{current.latinName}</span>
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
                label={tGuide("scaleNoise")}
                score={current.noiseLevel}
                colorHex={c1}
                scoreText={tGuide("outOfFive", {
                  value: current.noiseLevel,
                })}
              />
              <VarietyScaleRow
                label={tMetrics("careDifficulty")}
                score={current.careDifficulty}
                colorHex={c2}
                scoreText={tGuide("outOfFive", {
                  value: current.careDifficulty,
                })}
              />
              <VarietyScaleRow
                label={tCockatoo("socialityLabel")}
                score={current.socialityScore}
                colorHex={c3}
                scoreText={tGuide("outOfFive", {
                  value: current.socialityScore,
                })}
              />
              <VarietyScaleRow
                label={tGuide("scaleSpeech")}
                score={current.talkingAbility}
                colorHex={c1}
                scoreText={tGuide("outOfFive", {
                  value: current.talkingAbility,
                })}
              />
            </div>

            <div className="pt-2">
              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-plumage-coral px-6 py-3.5 text-xs font-semibold text-ink-primary transition-colors hover:bg-plumage-coral-hover sm:text-sm"
              >
                <TelegramIcon className="h-4 w-4 shrink-0" />
                <span>{tCockatoo("inquireVarietyCta")}</span>
              </a>
            </div>
          </div>
        </section>

        {/* 02 • ТЕМПЕРАМЕНТ, ГРОМКОСТЬ И ПРОФИЛЬ ВЛАДЕЛЬЦА */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="bento-surface space-y-4 rounded-3xl p-7 sm:p-9 lg:col-span-8">
            <p className="editorial-eyebrow" style={{ color: c1 }}>
              {tCockatoo("temperamentEyebrow")}
            </p>
            <h2 className="editorial-h2 text-ink-primary">
              {tCockatoo("temperamentTitle")}
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base md:text-lg">
              {current.temperamentDeepDive[typedLocale]}
            </p>
          </div>

          <div className="flex flex-col justify-between space-y-4 rounded-3xl border border-plumage-botanical/30 bg-gradient-to-br from-[#122D21] to-[#081610] p-7 sm:p-8 lg:col-span-4">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-plumage-botanical">
                <HeartHandshake className="h-4 w-4" />
                <span>{tCockatoo("idealOwnerLabel")}</span>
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

        {/* 03 • РАЦИОН, ВОЛЬЕР И СВЯЗКА С ОБЩИМ РАЗДЕЛОМ КАКАДУ И КОРМОМ PARROVIBE */}
        <section className="space-y-6">
          <div className="space-y-2">
            <p className="editorial-eyebrow text-plumage-botanical">
              {tCockatoo("careSpecificsEyebrow")}
            </p>
            <h2 className="editorial-h2 text-ink-primary">
              {tCockatoo("careSpecificsTitle")}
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
                  {tCockatoo("fullCockatooCareNote")}
                </p>
                <Link
                  href="/guide/cockatoo#overview"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-plumage-botanical underline-offset-4 hover:underline"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{tCockatoo("goToGeneralCockatooCare")}</span>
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
                {cockatooFeeds.map((feed) => (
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

        {/* 04 • КАКАДУ В ПРОДАЖЕ В ВИТРИНЕ PARROVIBE */}
        {cockatooParrotsForSale.length > 0 ? (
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
                <span>{tCockatoo("inquireVarietyCta")}</span>
              </MagneticButton>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cockatooParrotsForSale.map((parrot, idx) => (
                <ParrotShowcaseCard
                  key={parrot.id}
                  parrot={parrot}
                  index={idx}
                />
              ))}
            </div>
          </section>
        ) : null}

        {/* 05 • ДРУГИЕ ВИДЫ СЕМЕЙСТВА КАКАДУ */}
        <section className="border-t border-subtle pt-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="editorial-eyebrow text-plumage-botanical">
                {tCockatoo("otherCockatoosEyebrow")}
              </p>
              <h2 className="editorial-h2 text-ink-primary">
                {tCockatoo("otherCockatoosTitle")}
              </h2>
            </div>

            <MagneticButton variant="glass" size="md" href="/guide/cockatoo">
              <span>{tCockatoo("backToCockatooHub")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCockatoos.map((item) => (
              <Link
                key={item.id}
                href={`/guide/cockatoo/${item.slug}`}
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
                      {item.latinName}
                    </span>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-ink-primary transition-colors group-hover:text-plumage-botanical">
                      {item.name[typedLocale]}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-[11px] text-ink-muted">
                      {item.synonyms[typedLocale]}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-subtle px-1 pt-3 font-mono text-xs text-plumage-botanical">
                  <span>{tCockatoo("openVarietyCta")}</span>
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
