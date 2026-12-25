import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  HeartHandshake,
  Phone,
  ShieldCheck,
  Sparkles,
  Sprout,
  Stethoscope,
} from "lucide-react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { ParrotMediaGallery } from "@/components/parrots/ParrotMediaGallery";
import { ParrotShowcaseCard } from "@/components/parrots/ParrotShowcaseCard";
import { ParrotProductJsonLd } from "@/components/seo/JsonLd";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";
import {
  buildParrotInquiryLink,
  getParrotBySlug,
  PARROT_LISTINGS,
} from "@/data/parrots";
import { SITE_CONFIG } from "@/data/site.config";
import { hasSpeciesGuide } from "@/data/species-guide";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildLocalizedPageMetadata } from "@/lib/seo";
import { cn, formatPrice } from "@/lib/utils";

interface ParrotDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

/**
 * Статическая генерация всех комбинаций `[locale] × [slug]` для мгновенной загрузки на Vercel.
 */
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    PARROT_LISTINGS.map((parrot) => ({
      locale,
      slug: parrot.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: ParrotDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const activeLocale = (
    hasLocale(routing.locales, locale) ? locale : routing.defaultLocale
  ) as AppLocale;

  const parrot = getParrotBySlug(slug);
  if (!parrot) {
    return {};
  }

  const priceFormatted = formatPrice(
    parrot.price,
    parrot.currency,
    activeLocale
  );

  return buildLocalizedPageMetadata({
    locale: activeLocale,
    pathname: `/parrots/${parrot.slug}`,
    title: `${parrot.name[activeLocale]} — ${priceFormatted}`,
    description: parrot.shortDescription[activeLocale],
  });
}

export default async function ParrotDetailPage({
  params,
}: ParrotDetailPageProps) {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const parrot = getParrotBySlug(slug);
  if (!parrot) {
    notFound();
  }

  setRequestLocale(locale);
  const typedLocale = locale as AppLocale;

  const tDetail = await getTranslations({
    locale: typedLocale,
    namespace: "parrotDetail",
  });
  const tSpecies = await getTranslations({
    locale: typedLocale,
    namespace: "species",
  });
  const tGender = await getTranslations({
    locale: typedLocale,
    namespace: "gender",
  });
  const tCta = await getTranslations({
    locale: typedLocale,
    namespace: "cta",
  });

  const telegramInquiryHref = buildParrotInquiryLink(parrot, typedLocale);
  const isAvailable = parrot.status === "available";
  const speciesHasGuide = hasSpeciesGuide(parrot.species);
  const otherParrots = PARROT_LISTINGS.filter(
    (item) => item.slug !== parrot.slug
  );

  const guarantees = [
    {
      icon: Stethoscope,
      accentClass: "text-plumage-botanical border-plumage-botanical/25 bg-plumage-botanical/10",
      title: tDetail("g1Title"),
      body: tDetail("g1Body"),
    },
    {
      icon: Sprout,
      accentClass: "text-plumage-coral border-plumage-coral/25 bg-plumage-coral/10",
      title: tDetail("g2Title"),
      body: tDetail("g2Body"),
    },
    {
      icon: ShieldCheck,
      accentClass: "text-plumage-turquoise border-plumage-turquoise/25 bg-plumage-turquoise/10",
      title: tDetail("g3Title"),
      body: tDetail("g3Body"),
    },
    {
      icon: HeartHandshake,
      accentClass: "text-plumage-botanical border-plumage-botanical/25 bg-plumage-botanical/10",
      title: tDetail("g4Title"),
      body: tDetail("g4Body"),
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8 md:pt-36 xl:px-14">
      <ParrotProductJsonLd parrot={parrot} locale={typedLocale} />
      {/* ====================================================================
          ВЕРХНЯЯ СТРОКА ХЛЕБНЫХ КРОШЕК И ВОЗВРАТА В КАТАЛОГ
         ==================================================================== */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-subtle pb-5"
      >
        <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
          <li>
            <Link
              href="/"
              className="transition-colors hover:text-ink-primary"
            >
              {tDetail("breadcrumbHome")}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/parrots"
              className="transition-colors hover:text-ink-primary"
            >
              {tDetail("breadcrumbCatalog")}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink-primary">{parrot.name[typedLocale]}</li>
        </ol>

        <Link
          href="/parrots"
          className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary transition-colors hover:text-plumage-botanical"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{tCta("backToCatalog")}</span>
        </Link>
      </nav>

      {/* ====================================================================
          ОСНОВНОЙ СПЛИТ: ИНТЕРАКТИВНАЯ ГАЛЕРЕЯ + STICKY-ПАНЕЛЬ ДОСЬЕ И ЦЕНЫ
         ==================================================================== */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start xl:gap-12">
        {/* Блок А (слева вверху на desktop, 1-й на мобильном): Интерактивная галерея */}
        <div className="lg:col-span-7">
          <ParrotMediaGallery
            gallery={parrot.gallery}
            videoPreview={parrot.videoPreviewPlaceholder}
            species={parrot.species}
            locale={typedLocale}
            telegramVideoInquiryHref={telegramInquiryHref}
          />
        </div>

        {/* Блок Б (справа sticky на desktop, сразу под галереей на мобильном): Вид, Цена, Характеристики и CTA */}
        <aside className="lg:col-span-5 lg:row-span-2 lg:sticky lg:top-28">
          <div className="bento-surface rounded-[2rem] p-6 sm:p-8 space-y-6">
            {/* Кликабельный вид попугая -> ведет на соответствующую статью /guide/[species] */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <Link
                href={speciesHasGuide ? `/guide/${parrot.species}` : "/guide"}
                className="group inline-flex items-center gap-2 rounded-full border border-plumage-turquoise/35 bg-plumage-turquoise/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-plumage-turquoise transition-colors hover:bg-plumage-turquoise hover:text-[#06110D]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{tSpecies(`${parrot.species}Full`)}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              {/* Бейдж статуса */}
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium",
                  isAvailable
                    ? "border-plumage-botanical/35 bg-plumage-botanical/10 text-plumage-botanical"
                    : "border-plumage-coral/35 bg-plumage-coral/10 text-plumage-coral"
                )}
              >
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    isAvailable
                      ? "bg-plumage-botanical shadow-[0_0_8px_#4ADE80]"
                      : "bg-plumage-coral"
                  )}
                />
                <span>
                  {isAvailable
                    ? tDetail("statusAvailable")
                    : tDetail("statusReserved")}
                </span>
              </span>
            </div>

            {/* Кличка / заголовок и латинский подвид */}
            <div>
              <h1 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink-primary sm:text-3xl">
                {parrot.name[typedLocale]}
              </h1>
              <p className="mt-1.5 font-mono text-xs text-ink-muted">
                {parrot.subspeciesTitle[typedLocale]}
              </p>
              {speciesHasGuide ? (
                <Link
                  href={`/guide/${parrot.species}`}
                  className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-plumage-botanical underline-offset-4 hover:underline"
                >
                  <span>{tDetail("speciesGuideLink")}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              ) : null}
            </div>

            {/* Всегда заметная крупная цена */}
            <div className="rounded-2xl border border-strong bg-jungle-canvas/80 p-5">
              <p className="editorial-price text-3xl text-ink-primary sm:text-4xl">
                {formatPrice(parrot.price, parrot.currency, typedLocale)}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {tDetail("openPriceNote")}
              </p>
            </div>

            {/* Два главных CTA: Telegram (с автоподстановкой птицы и цены) + Прямой звонок */}
            <div className="space-y-3">
              <a
                href={telegramInquiryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-plumage-coral px-6 py-4 text-center text-sm font-semibold text-ink-primary shadow-coral-glow transition-colors duration-300 hover:bg-plumage-coral-hover"
              >
                <TelegramIcon className="h-4 w-4 shrink-0" />
                <span>{tDetail("primaryTelegramCta")}</span>
              </a>

              <a
                href={SITE_CONFIG.contacts.phoneHref}
                className="glass-panel flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 font-mono text-sm text-ink-primary transition-colors hover:border-plumage-botanical/50"
              >
                <Phone className="h-4 w-4 shrink-0 text-plumage-botanical" />
                <span>
                  {tDetail("callDirectCta")} {SITE_CONFIG.contacts.phoneDisplay}
                </span>
              </a>
            </div>

            {/* Структурированная таблица характеристик */}
            <div className="border-t border-subtle pt-5">
              <h2 className="editorial-eyebrow mb-3 text-ink-secondary">
                {tDetail("specsTitle")}
              </h2>

              <dl className="divide-y divide-white/[0.07] text-xs sm:text-sm">
                <div className="flex items-start justify-between gap-4 py-2.5">
                  <dt className="text-ink-muted">{tDetail("specAge")}</dt>
                  <dd className="text-right font-mono font-semibold text-ink-primary">
                    {parrot.age[typedLocale]}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 py-2.5">
                  <dt className="text-ink-muted">{tDetail("specGender")}</dt>
                  <dd className="text-right font-mono font-semibold text-ink-primary">
                    {tGender(parrot.gender)}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 py-2.5">
                  <dt className="shrink-0 text-ink-muted">
                    {tDetail("specRingDocs")}
                  </dt>
                  <dd className="max-w-[230px] text-right text-xs leading-snug text-ink-primary">
                    <span className="block font-mono font-semibold text-plumage-botanical">
                      {parrot.ringNumber}
                    </span>
                    <span className="text-ink-secondary">
                      {parrot.documents[typedLocale]}
                    </span>
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 py-2.5">
                  <dt className="shrink-0 text-ink-muted">
                    {tDetail("specTameStatus")}
                  </dt>
                  <dd className="max-w-[230px] text-right text-xs leading-snug text-ink-primary">
                    {parrot.handFed
                      ? tDetail("specTameYes")
                      : tDetail("specTameNo")}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 py-2.5">
                  <dt className="shrink-0 text-ink-muted">
                    {tDetail("specDiet")}
                  </dt>
                  <dd className="max-w-[230px] text-right text-xs leading-snug text-ink-secondary">
                    {tDetail("specDietValue")}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 py-2.5">
                  <dt className="shrink-0 text-ink-muted">
                    {tDetail("specTemperament")}
                  </dt>
                  <dd className="max-w-[230px] text-right text-xs leading-snug text-ink-secondary">
                    {parrot.shortDescription[typedLocale]}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </aside>

        {/* Блок В (слева под галереей на desktop, 3-й на мобильном): Развернутое досье характера и здоровья */}
        <div className="grid grid-cols-1 gap-5 lg:col-span-7">
          <article className="bento-surface rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-plumage-coral">
              <Sparkles className="h-4 w-4" />
              <h2>{tDetail("personalityTitle")}</h2>
            </div>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {parrot.personality[typedLocale]}
            </p>
          </article>

          <article className="bento-surface rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-plumage-botanical">
              <Stethoscope className="h-4 w-4" />
              <h2>{tDetail("healthTitle")}</h2>
            </div>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {parrot.healthNotes[typedLocale]}
            </p>
          </article>
        </div>
      </section>

      {/* ====================================================================
          ЧТО ВХОДИТ ПРИ ПОКУПКЕ / ГАРАНТИИ PARROVIBE
         ==================================================================== */}
      <section className="mt-20 border-t border-subtle pt-16 md:mt-28 md:pt-20">
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="editorial-eyebrow text-plumage-botanical">
            {tDetail("guaranteesEyebrow")}
          </p>
          <RevealText
            as="h2"
            text={tDetail("guaranteesTitle")}
            mode="words"
            className="editorial-h2 text-ink-primary"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {guarantees.map((item, idx) => {
            const Icon = item.icon;
            // Асимметричный Bento-ритм (7+5 и 5+7 на desktop вместо однообразных колонок)
            const spanClass =
              idx === 0 || idx === 3 ? "lg:col-span-7" : "lg:col-span-5";

            return (
              <article
                key={item.title}
                className={cn(
                  "bento-surface flex flex-col justify-between rounded-3xl p-6 sm:p-8",
                  spanClass
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "inline-flex h-11 w-11 items-center justify-center rounded-2xl border",
                        item.accentClass
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="editorial-h3 text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {item.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          ДРУГИЕ ПОПУГАИ В ВИТРИНЕ
         ==================================================================== */}
      {otherParrots.length > 0 ? (
        <section className="mt-20 border-t border-subtle pt-16 md:mt-28 md:pt-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="editorial-eyebrow text-plumage-turquoise">
                {tDetail("relatedEyebrow")}
              </p>
              <h2 className="editorial-h2 text-ink-primary">
                {tDetail("relatedTitle")}
              </h2>
            </div>

            <MagneticButton variant="glass" size="md" href="/parrots">
              <span>{tDetail("backToAllCta")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherParrots.slice(0, 3).map((relatedParrot, idx) => (
              <ParrotShowcaseCard
                key={relatedParrot.id}
                parrot={relatedParrot}
                index={idx}
              />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
