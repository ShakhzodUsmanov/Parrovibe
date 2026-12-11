"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  GitFork,
} from "lucide-react";
import type { ReactNode } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface BreadcrumbEntry {
  label: string;
  href?: string;
}

export interface NeighborLink {
  label: string;
  shortTitle: string;
  href: string;
}

export interface TelemetryStat {
  label: string;
  value: string;
}

interface CinematicSpeciesHeaderProps {
  /** Порядковый индекс слева, как на референсе `02 WONDERFUL NATURE` (`"01"`, `"02"`, `"ARA"`) */
  indexNumber: string;
  /** Общее количество элементов в серии, например `"07"` */
  totalCount?: string;
  /** Гигантское фоновое слово позади композиции, как `PARROT` на референсе NatGeo */
  displayWord: string;
  /** Три цвета оперения для концентрического ореола и вертикальной линии цитаты */
  chromaticColors: readonly [string, string, string];
  /** Плашка типа вида (Природный вид / Гибрид F1 / Гибрид F2) */
  badgeText: string;
  /** Латинское название или генетическая формула скрещивания */
  latinOrFormula: string;
  /** Крупный 2-строчный журнальный заголовок (поддерживает `\n`) */
  headline: string;
  /** Цитата с вертикальной линией в духе National Geographic */
  quote: string;
  /** Путь к полноэкранному фото `16:9` (птица справа, темная тень джунглей слева) */
  imageSrc: string;
  imageAlt: string;
  imageFormatHint: string;
  breadcrumbs: BreadcrumbEntry[];
  backLink?: {
    label: string;
    href: string;
  };
  /** Интерактивный блок родителей для гибридов (опционально) */
  parentageSlot?: ReactNode;
  /** Кнопки или действия слева (опционально) */
  actionsSlot?: ReactNode;
  /** Нижняя навигация `< ПРЕД. | СЛЕД. >` между видами, как на референсе */
  prevLink?: NeighborLink;
  nextLink?: NeighborLink;
  /** Якорь для плавного скролла вниз к содержанию статьи */
  scrollTargetId?: string;
  scrollLabel?: string;
  /** Компактные метрики справа внизу кадра */
  stats?: TelemetryStat[];
}

/**
 * Полноэкранный кинематографичный Header страницы вида/гибрида в стиле референсов National Geographic × Editorial:
 * - Бесшовное полноэкранное фото попугая справа, выходящее из глубокой тени ночных джунглей `#06110D`.
 * - Монументальное фоновое слово (`ARARAUNA`, `SCARLET`, `HARLEQUIN`, `MACAW`) + концентрический цветовой ореол оперения.
 * - Журнальная левая колонка с индексом (`01`), двухстрочным Display-заголовком, вертикальной линией цитаты
 *   и переключателем `< ПРЕД. | СЛЕД. >` между видами.
 */
export function CinematicSpeciesHeader({
  indexNumber,
  totalCount = "07",
  displayWord,
  chromaticColors,
  badgeText,
  latinOrFormula,
  headline,
  quote,
  imageSrc,
  imageAlt,
  imageFormatHint,
  breadcrumbs,
  backLink,
  parentageSlot,
  actionsSlot,
  prevLink,
  nextLink,
  scrollTargetId,
  scrollLabel,
  stats,
}: CinematicSpeciesHeaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const { lenis } = useSmoothScroll();

  const [primaryHex, secondaryHex, tertiaryHex] = chromaticColors;
  const headlineLines = headline.split("\n").filter(Boolean);

  const handleScrollDown = () => {
    if (!scrollTargetId) {
      return;
    }
    const target = document.getElementById(scrollTargetId);
    if (!target) {
      return;
    }
    if (lenis) {
      lenis.scrollTo(target, { offset: -96, duration: 1.0 });
    } else {
      const y = target.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({
        top: y,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <header className="relative isolate flex min-h-[82dvh] w-full flex-col justify-between overflow-hidden border-b border-subtle bg-[#06110D] pb-10 pt-24 sm:pt-28 lg:min-h-[88dvh] lg:pb-14 lg:pt-32">
      {/* ====================================================================
          СЛОЙ 1 (z-0): Полноэкранный портрет попугая справа с плавным выходом из тени #06110D
         ==================================================================== */}
      <motion.div
        initial={
          prefersReducedMotion ? { opacity: 1 } : { opacity: 0.4, scale: 1.045 }
        }
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <MediaFrame
          src={imageSrc}
          alt={imageAlt}
          aspectRatio="16:9"
          formatHint={imageFormatHint}
          priority
          compactPlaceholder
          className="h-full w-full rounded-none border-0 !aspect-auto"
          imageClassName="object-cover object-[74%_center] sm:object-[70%_center] lg:object-[65%_center] group-hover:scale-100"
        />

        {/* Бесшовные градиентные маски: сохраняют птицу справа яркой и читаемой, а левую часть — глубокой обсидиановой */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#06110D] via-[#06110D]/82 to-[#06110D]/20 sm:via-[#06110D]/68 lg:via-[#06110D]/38 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#06110D]/85 via-[#06110D]/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#06110D] via-[#06110D]/72 to-transparent"
        />
      </motion.div>

      {/* ====================================================================
          СЛОЙ 2 (z-10): Концентрический ореол оперения + гигантское фоновое слово (референс NatGeo)
         ==================================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden select-none"
      >
        {/* Деликатные концентрические спектральные кольца цвета пера за птицей */}
        <svg
          viewBox="0 0 600 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -right-24 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 opacity-[0.22] sm:right-[6%] lg:right-[14%] lg:h-[42rem] lg:w-[42rem]"
        >
          <circle
            cx="300"
            cy="300"
            r="250"
            stroke={primaryHex}
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <circle
            cx="300"
            cy="300"
            r="212"
            stroke={secondaryHex}
            strokeOpacity="0.38"
            strokeWidth="1.2"
            strokeDasharray="6 10"
          />
          <circle
            cx="300"
            cy="300"
            r="174"
            stroke={tertiaryHex}
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
        </svg>

        {/* Гигантская фоновая типографика названия вида */}
        <div className="absolute inset-x-0 top-[24%] px-4 lg:top-[20%] xl:px-12">
          <span
            className="editorial-hero-word block text-[clamp(3.3rem,12.2vw,12.4rem)] tracking-[-0.04em] text-white/[0.065]"
            style={{
              WebkitTextStroke: "1px rgba(244, 247, 245, 0.08)",
            }}
          >
            {displayWord}
          </span>
        </div>
      </div>

      {/* ====================================================================
          СЛОЙ 3 (z-20): Верхняя строка хлебных крошек и возврата в Атлас Ара
         ==================================================================== */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8 xl:px-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-secondary">
            {breadcrumbs.map((crumb, idx) => (
              <li key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-2">
                {idx > 0 ? <span aria-hidden="true" className="text-ink-muted">/</span> : null}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-ink-primary"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-ink-primary font-medium">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {backLink ? (
          <Link
            href={backLink.href}
            className="glass-deep inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-ink-primary transition-colors hover:border-plumage-botanical/50 hover:text-plumage-botanical"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{backLink.label}</span>
          </Link>
        ) : null}
      </div>

      {/* ====================================================================
          СЛОЙ 4 (z-20): Центральная журнальная колонка слева (02 + Заголовок + Цитата)
         ==================================================================== */}
      <div className="relative z-20 mx-auto my-auto w-full max-w-7xl px-5 py-10 sm:px-8 xl:px-14">
        <div className="max-w-2xl space-y-6">
          {/* Бейдж происхождения + латинская таксономия */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider backdrop-blur-md"
              style={{
                borderColor: `${primaryHex}66`,
                backgroundColor: "rgba(6, 17, 13, 0.72)",
                color: primaryHex,
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: primaryHex }}
              />
              <span>{badgeText}</span>
            </span>

            <span className="glass-deep rounded-full px-3.5 py-1 font-mono text-xs italic text-ink-primary/90">
              {latinOrFormula}
            </span>
          </div>

          {/* Индекс слева + Крупный 2-строчный заголовок как на референсе `02 WONDERFUL NATURE` */}
          <div className="flex items-start gap-4 sm:gap-6">
            <span
              className="mt-1 hidden sm:inline-block font-mono text-xl font-bold tracking-wider md:text-2xl"
              style={{ color: primaryHex }}
            >
              {indexNumber}
            </span>

            <h1 className="font-display text-[clamp(1.85rem,4.3vw,3.85rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.03em] text-ink-primary drop-shadow-[0_12px_32px_rgba(0,0,0,0.75)]">
              {headlineLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </div>

          {/* Интерактивная формула родителей (для гибридов Арлекин, Каталина, Камелот) */}
          {parentageSlot ? (
            <div className="pt-1">{parentageSlot}</div>
          ) : null}

          {/* Энциклопедическая цитата с вертикальной линией (референс NatGeo) */}
          <div
            className="border-l-2 pl-4 sm:ml-11 sm:pl-5"
            style={{ borderColor: primaryHex }}
          >
            <p className="max-w-xl text-sm leading-relaxed text-ink-primary/90 drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] sm:text-base">
              {quote}
            </p>
          </div>

          {/* Дополнительные CTA-кнопки (для хаба /guide/ara) */}
          {actionsSlot ? (
            <div className="pt-2 sm:ml-11">{actionsSlot}</div>
          ) : null}
        </div>
      </div>

      {/* ====================================================================
          СЛОЙ 5 (z-20): Нижняя панель кадра (01/07 + < PREV | NEXT > + Метрики)
         ==================================================================== */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-6 px-5 sm:px-8 xl:px-14">
        {/* Левый нижний угол: счетчик 01/07 + переключатель < ПРЕД. | СЛЕД. > */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="flex items-baseline gap-1.5 font-mono">
            <span className="text-2xl font-bold text-ink-primary sm:text-3xl">
              {indexNumber}
            </span>
            <span className="text-xs text-ink-muted">/ {totalCount}</span>
          </div>

          {prevLink || nextLink ? (
            <div className="glass-deep inline-flex items-center divide-x divide-white/10 rounded-full">
              {prevLink ? (
                <Link
                  href={prevLink.href}
                  className="group inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink-secondary transition-colors hover:text-ink-primary"
                  title={prevLink.shortTitle}
                >
                  <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  <span>{prevLink.label}</span>
                </Link>
              ) : null}

              {nextLink ? (
                <Link
                  href={nextLink.href}
                  className="group inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink-primary transition-colors hover:text-plumage-botanical"
                  title={nextLink.shortTitle}
                >
                  <span>
                    {nextLink.label}: {nextLink.shortTitle}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              ) : null}
            </div>
          ) : null}

          {scrollTargetId && scrollLabel ? (
            <button
              type="button"
              onClick={handleScrollDown}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-secondary transition-colors hover:text-plumage-botanical"
            >
              <span>{scrollLabel}</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        {/* Правый нижний угол: компактные стеклянные плашки характеристик */}
        {stats && stats.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2.5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={cn(
                  "glass-deep rounded-2xl px-4 py-2.5 backdrop-blur-xl"
                )}
              >
                <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  {stat.label}
                </span>
                <span className="mt-0.5 block font-mono text-xs sm:text-sm font-semibold text-ink-primary">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </header>
  );
}

/**
 * Интерактивная плашка генетической формулы для гибридных Ара в Header (`Parent A × Parent B`).
 */
export function HybridParentagePill({
  label,
  parentAName,
  parentAHref,
  parentBName,
  parentBHref,
}: {
  label: string;
  parentAName: string;
  parentAHref: string;
  parentBName: string;
  parentBHref: string;
}) {
  return (
    <div className="glass-deep inline-flex flex-wrap items-center gap-2 rounded-2xl px-4 py-2.5 text-xs sm:ml-11">
      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-plumage-botanical">
        <GitFork className="h-3.5 w-3.5" />
        <span>{label}:</span>
      </span>

      <Link
        href={parentAHref}
        className="rounded-full border border-subtle bg-jungle-card/90 px-3 py-1 font-medium text-ink-primary transition-colors hover:border-plumage-turquoise/60 hover:text-plumage-turquoise"
      >
        {parentAName}
      </Link>

      <span className="font-mono font-bold text-plumage-coral">×</span>

      <Link
        href={parentBHref}
        className="rounded-full border border-subtle bg-jungle-card/90 px-3 py-1 font-medium text-ink-primary transition-colors hover:border-plumage-coral/60 hover:text-plumage-coral"
      >
        {parentBName}
      </Link>
    </div>
  );
}
