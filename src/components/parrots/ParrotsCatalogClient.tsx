"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MediaFrame, type MediaAccent } from "@/components/ui/MediaFrame";
import { RevealText } from "@/components/ui/RevealText";
import {
  buildParrotInquiryLink,
  buildWaitlistTelegramLink,
  PARROT_LISTINGS,
  type ParrotListing,
} from "@/data/parrots";
import { SITE_CONFIG } from "@/data/site.config";
import { hasSpeciesGuide } from "@/data/species-guide";
import type { AppLocale, ParrotSpeciesId } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { cn, formatPrice } from "@/lib/utils";

type SpeciesFilterValue = "all" | ParrotSpeciesId;

const BASE_SPECIES_FILTERS: readonly ParrotSpeciesId[] = [
  "ara",
  "jaco",
  "lori",
  "cockatoo",
  "caique",
] as const;

const SPECIES_ACCENT: Record<ParrotSpeciesId, MediaAccent> = {
  jaco: "coral",
  ara: "turquoise",
  cockatoo: "botanical",
  caique: "coral",
  lori: "coral",
};

const SPECIES_TAG_STYLE: Record<ParrotSpeciesId, string> = {
  jaco: "border-plumage-coral/40 text-plumage-coral bg-[#06110D]/85",
  ara: "border-plumage-turquoise/40 text-plumage-turquoise bg-[#06110D]/85",
  cockatoo:
    "border-plumage-botanical/40 text-plumage-botanical bg-[#06110D]/85",
  caique: "border-[#FF6B35]/45 text-[#FF8A5B] bg-[#06110D]/85",
  lori: "border-plumage-coral/45 text-plumage-coral bg-[#06110D]/85",
};

/**
 * Крупная статусная карточка попугая для страницы каталога `/parrots`.
 * При выборе фильтра с 1 птицей автоматически разворачивается в горизонтальный журнальный разворот (`isSingleSpread`),
 * чтобы витрина всегда выглядела масштабно и сбалансированно.
 */
function CatalogParrotCard({
  parrot,
  locale,
  isSingleSpread,
}: {
  parrot: ParrotListing;
  locale: AppLocale;
  isSingleSpread: boolean;
}) {
  const tCatalog = useTranslations("catalog");
  const tSpecies = useTranslations("species");
  const tStatus = useTranslations("status");
  const tGender = useTranslations("gender");
  const tMetrics = useTranslations("metrics");
  const prefersReducedMotion = useReducedMotion();

  const cover = parrot.gallery[0];
  const telegramHref = buildParrotInquiryLink(parrot, locale);
  const isAvailable = parrot.status === "available";

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, scale: 0.97, y: 20 }
      }
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.96, y: 12 }
      }
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group/card bento-surface overflow-hidden rounded-[2rem] p-4 sm:p-5",
        isSingleSpread
          ? "lg:col-span-2 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:p-6"
          : "flex flex-col justify-between"
      )}
    >
      {/* Медиа-зона с портретом птицы и видовыми/статусными бейджами */}
      <div
        className={cn(
          "relative",
          isSingleSpread ? "lg:col-span-5" : "w-full"
        )}
      >
        <Link
          href={`/parrots/${parrot.slug}`}
          aria-label={parrot.name[locale]}
          className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plumage-botanical"
        >
          <MediaFrame
            src={cover.src}
            alt={cover.alt[locale]}
            aspectRatio="4:5"
            formatHint={cover.formatHint}
            accent={SPECIES_ACCENT[parrot.species]}
            className={cn(
              "rounded-2xl",
              isSingleSpread && "lg:h-full lg:min-h-[440px]"
            )}
          />
        </Link>

        {/* Плавающие верхние бейджи: Вид + Статус наличия/брони */}
        <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-30 flex flex-wrap items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider backdrop-blur-md",
              SPECIES_TAG_STYLE[parrot.species]
            )}
          >
            {tSpecies(parrot.species)}
          </span>

          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider backdrop-blur-md",
              isAvailable
                ? "border-plumage-botanical/40 bg-[#06110D]/85 text-plumage-botanical"
                : "border-plumage-coral/40 bg-[#06110D]/85 text-plumage-coral"
            )}
          >
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                isAvailable
                  ? "bg-plumage-botanical shadow-[0_0_10px_#4ADE80]"
                  : "bg-plumage-coral"
              )}
            />
            <span>
              {isAvailable
                ? tCatalog("statusAvailable")
                : tCatalog("statusReserved")}
            </span>
          </span>
        </div>
      </div>

      {/* Информационная часть карточки */}
      <div
        className={cn(
          "flex flex-col justify-between",
          isSingleSpread
            ? "lg:col-span-7 py-2 lg:px-3"
            : "flex-1 px-1.5 pt-6 sm:px-2"
        )}
      >
        <div className="space-y-4">
          {/* Подвид + быстрая ссылка в энциклопедию вида */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs text-ink-muted">
              {parrot.subspeciesTitle[locale]}
            </p>

            {hasSpeciesGuide(parrot.species) ? (
              <Link
                href={`/guide/${parrot.species}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-subtle bg-jungle-canvas/60 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-secondary transition-colors hover:border-plumage-botanical/40 hover:text-plumage-botanical"
              >
                <BookOpen className="h-3 w-3" />
                <span>{tCatalog("speciesGuideHint")}</span>
              </Link>
            ) : null}
          </div>

          {/* Имя/заголовок птицы */}
          <Link
            href={`/parrots/${parrot.slug}`}
            className="block focus-visible:outline-none"
          >
            <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink-primary transition-colors duration-300 group-hover/card:text-plumage-botanical sm:text-[1.7rem]">
              {parrot.name[locale]}
            </h2>
          </Link>

          {/* Описание */}
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {parrot.shortDescription[locale]}
          </p>

          {/* Таблица из 4 ключевых атрибутов (Возраст, Пол, Ручной выкормыш, Кольцо) */}
          <dl className="grid grid-cols-2 gap-2.5 pt-1 sm:grid-cols-4">
            <div className="rounded-2xl border border-subtle bg-jungle-canvas/65 p-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                {tMetrics("age")}
              </dt>
              <dd className="mt-1 font-mono text-xs font-semibold text-ink-primary">
                {parrot.age[locale]}
              </dd>
            </div>

            <div className="rounded-2xl border border-subtle bg-jungle-canvas/65 p-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                {tMetrics("gender")}
              </dt>
              <dd className="mt-1 font-mono text-xs font-semibold text-ink-primary">
                {tGender(parrot.gender)}
              </dd>
            </div>

            <div className="rounded-2xl border border-subtle bg-jungle-canvas/65 p-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                ParroVibe
              </dt>
              <dd className="mt-1 font-mono text-xs font-semibold text-plumage-botanical">
                {parrot.handFed ? tStatus("handFed") : tStatus("ringed")}
              </dd>
            </div>

            <div className="rounded-2xl border border-subtle bg-jungle-canvas/65 p-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                {tMetrics("ringNumber")}
              </dt>
              <dd className="mt-1 font-mono text-xs font-semibold text-ink-primary">
                {parrot.ringNumber}
              </dd>
            </div>
          </dl>
        </div>

        {/* Нижняя конверсионная панель: Крупная открытая цена + Кнопки Подробнее и Telegram */}
        <div className="mt-6 flex flex-col gap-4 border-t border-subtle pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
              {tMetrics("price")}
            </span>
            <p className="editorial-price mt-0.5 text-2xl text-ink-primary sm:text-3xl">
              {formatPrice(parrot.price, parrot.currency, locale)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={`/parrots/${parrot.slug}`}
              className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-full border border-strong bg-jungle-surface px-5 py-3 text-xs sm:text-sm font-medium text-ink-primary transition-all duration-300 ease-editorial hover:border-plumage-botanical/60 hover:bg-jungle-hover"
            >
              <span>{tCatalog("detailsCta")}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
            </Link>

            <a
              href={telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-full bg-plumage-coral px-5 py-3 text-xs sm:text-sm font-semibold text-ink-primary shadow-coral-glow transition-colors duration-300 hover:bg-plumage-coral-hover"
            >
              <TelegramIcon className="h-4 w-4 shrink-0" />
              <span>{tCatalog("askTelegramCta")}</span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Интерактивная витрина каталога `/parrots` с фильтром по видам (`layoutId`)
 * и блоком листа ожидания на ближайших птенцов.
 */
export function ParrotsCatalogClient() {
  const locale = useLocale() as AppLocale;
  const tCatalog = useTranslations("catalog");
  const tSpecies = useTranslations("species");
  const prefersReducedMotion = useReducedMotion();

  const [selectedSpecies, setSelectedSpecies] =
    useState<SpeciesFilterValue>("all");

  const countsBySpecies = useMemo<Record<SpeciesFilterValue, number>>(() => {
    return {
      all: PARROT_LISTINGS.length,
      jaco: PARROT_LISTINGS.filter((p) => p.species === "jaco").length,
      ara: PARROT_LISTINGS.filter((p) => p.species === "ara").length,
      cockatoo: PARROT_LISTINGS.filter((p) => p.species === "cockatoo").length,
      caique: PARROT_LISTINGS.filter((p) => p.species === "caique").length,
      lori: PARROT_LISTINGS.filter((p) => p.species === "lori").length,
    };
  }, []);

  const filterOptions = useMemo<SpeciesFilterValue[]>(() => {
    const activeSpecies = BASE_SPECIES_FILTERS.filter(
      (sp) => countsBySpecies[sp] > 0
    );
    return ["all", ...activeSpecies];
  }, [countsBySpecies]);

  const filteredParrots = useMemo(() => {
    if (selectedSpecies === "all") {
      return PARROT_LISTINGS;
    }
    return PARROT_LISTINGS.filter(
      (parrot) => parrot.species === selectedSpecies
    );
  }, [selectedSpecies]);

  const waitlistTelegramHref = buildWaitlistTelegramLink(locale);

  return (
    <main className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8 md:pt-36 xl:px-14">
      {/* ====================================================================
          ЖУРНАЛЬНЫЙ ЗАГОЛОВОК КАТАЛОГА И ДОВЕРИТЕЛЬНЫЕ БЕЙДЖИ
         ==================================================================== */}
      <header className="border-b border-subtle pb-10 md:pb-14">
        <div className="max-w-3xl space-y-5">
          <p className="editorial-eyebrow text-plumage-botanical">
            {tCatalog("eyebrow")}
          </p>

          <RevealText
            as="h1"
            text={tCatalog("title")}
            mode="words"
            className="editorial-h1 text-ink-primary"
          />

          <p className="editorial-lead">{tCatalog("subtitle")}</p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-ink-primary">
              <Sparkles className="h-3.5 w-3.5 text-plumage-coral" />
              <span>{tCatalog("pillHandFed")}</span>
            </span>
            <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-ink-primary">
              <CheckCircle2 className="h-3.5 w-3.5 text-plumage-botanical" />
              <span>{tCatalog("pillOpenPrice")}</span>
            </span>
            <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-ink-secondary">
              <ShieldCheck className="h-3.5 w-3.5 text-plumage-turquoise" />
              <span>{tCatalog("pillLiveVisit")}</span>
            </span>
          </div>
        </div>

        {/* Интерактивный фильтр по видам: Все • Жако • Ара • Какаду */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={tCatalog("filterLabel")}
            className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-subtle bg-jungle-surface/80 p-1.5 backdrop-blur-md"
          >
            {filterOptions.map((option) => {
              const isActive = selectedSpecies === option;
              const count = countsBySpecies[option];

              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedSpecies(option)}
                  className={cn(
                    "relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plumage-botanical",
                    isActive
                      ? "text-[#06110D]"
                      : "text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId={
                        prefersReducedMotion
                          ? undefined
                          : "catalog-species-filter-pill"
                      }
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full bg-plumage-botanical shadow-botanical-glow"
                    />
                  ) : null}

                  <span>{tSpecies(option)}</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none",
                      isActive
                        ? "bg-[#06110D]/18 text-[#06110D]"
                        : "bg-white/[0.06] text-ink-muted"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ====================================================================
          КРУПНАЯ 2-КОЛОНОЧНАЯ ЖУРНАЛЬНАЯ СЕТКА КАРТОЧЕК С LAYOUT-ПЕРЕСТРОЙКОЙ
         ==================================================================== */}
      <section aria-live="polite" className="mt-10 md:mt-14">
        <LayoutGroup>
          <motion.div
            layout={!prefersReducedMotion}
            className="grid grid-cols-1 gap-7 lg:grid-cols-2 xl:gap-9"
          >
            <AnimatePresence mode="popLayout">
              {filteredParrots.map((parrot) => (
                <CatalogParrotCard
                  key={parrot.id}
                  parrot={parrot}
                  locale={locale}
                  isSingleSpread={filteredParrots.length === 1}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </section>

      {/* ====================================================================
          НИЖНИЙ БЛОК ЛИСТА ОЖИДАНИЯ: «НЕ НАШЛИ НУЖНЫЙ ВИД?»
         ==================================================================== */}
      <section className="mt-16 md:mt-24">
        <div className="relative overflow-hidden rounded-[2rem] border border-strong bg-gradient-to-br from-[#122D21] via-[#0B1D16] to-[#06110D] p-7 shadow-bento sm:p-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-plumage-turquoise/12 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-3">
              <p className="editorial-eyebrow text-plumage-turquoise">
                {tCatalog("waitlistEyebrow")}
              </p>
              <h2 className="font-display text-xl font-bold leading-snug tracking-tight text-ink-primary sm:text-2xl md:text-3xl">
                {tCatalog("waitlistTitle")}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                {tCatalog("waitlistBody")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
              <MagneticButton
                variant="primary"
                size="lg"
                externalHref={waitlistTelegramHref}
              >
                <TelegramIcon className="h-4 w-4" />
                <span>{tCatalog("waitlistCta")}</span>
              </MagneticButton>

              <MagneticButton
                variant="glass"
                size="lg"
                externalHref={SITE_CONFIG.contacts.phoneHref}
              >
                <Phone className="h-4 w-4 text-plumage-botanical" />
                <span className="font-mono text-sm">
                  {SITE_CONFIG.contacts.phoneDisplay}
                </span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
