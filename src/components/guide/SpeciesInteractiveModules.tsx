"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  RotateCcw,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { getGuideAccentPalette } from "@/components/guide/guide-theme";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import type {
  ChecklistItem,
  SpeciesFaqItem,
  SpeciesGuide,
} from "@/data/species-guide";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface AnchorChapter {
  id: string;
  label: string;
}

/**
 * Sticky-навигация по 7 главам статьи вида (`/guide/[species]`):
 * - На Desktop (`lg+`): вертикальное sticky-оглавление слева с живым отслеживанием активной секции (`IntersectionObserver`)
 *   и быстрым переключателем на другие виды энциклопедии.
 * - На Мобильных (`< lg`): компактная горизонтальная sticky-лента якорей под шапкой.
 */
export function SpeciesAnchorNav({
  chapters,
  currentSlug,
  otherGuides,
  locale,
  variant,
}: {
  chapters: AnchorChapter[];
  currentSlug: string;
  otherGuides: Array<{ slug: string; shortName: string; latinName: string }>;
  locale: AppLocale;
  variant: "mobile" | "desktop";
}) {
  const t = useTranslations("guideDetail");
  const { lenis } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(
    chapters[0]?.id ?? "overview"
  );

  useEffect(() => {
    const elements = chapters
      .map((ch) => document.getElementById(ch.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -64% 0px",
        threshold: [0, 0.2],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [chapters]);

  const jumpToChapter = (id: string) => {
    setActiveId(id);
    const target = document.getElementById(id);
    if (!target) {
      return;
    }

    if (lenis) {
      lenis.scrollTo(target, { offset: -112, duration: 0.9 });
    } else {
      const y = target.getBoundingClientRect().top + window.scrollY - 112;
      window.scrollTo({
        top: y,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  if (variant === "mobile") {
    return (
      <nav
        aria-label={t("navTitle")}
        className="sticky top-[64px] z-30 -mx-5 mb-8 overflow-x-auto border-y border-subtle bg-[#06110D]/90 px-5 py-2.5 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:hidden"
      >
        <div className="flex min-w-max items-center gap-1.5">
          {chapters.map((ch, idx) => {
            const isActive = activeId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(ch.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors",
                  isActive
                    ? "bg-plumage-botanical font-semibold text-[#06110D]"
                    : "border border-subtle bg-jungle-card/65 text-ink-secondary hover:text-ink-primary"
                )}
              >
                0{idx + 1} • {ch.label}
              </button>
            );
          })}
        </div>
      </nav>
    );
  }

  return (
    <aside
      aria-label={t("navTitle")}
      data-current-locale={locale}
      data-current-species={currentSlug}
      className="hidden lg:block lg:sticky lg:top-28 space-y-6"
    >
      <div className="bento-surface rounded-3xl p-5">
        <p className="editorial-eyebrow mb-4 text-plumage-botanical">
          {t("navTitle")}
        </p>

        <ul className="space-y-1">
          {chapters.map((ch, idx) => {
            const isActive = activeId === ch.id;
            return (
              <li key={ch.id}>
                <button
                  type="button"
                  onClick={() => jumpToChapter(ch.id)}
                  className={cn(
                    "relative flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-colors",
                    isActive
                      ? "text-ink-primary"
                      : "text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId={
                        prefersReducedMotion
                          ? undefined
                          : "desktop-guide-toc-pill"
                      }
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl border border-plumage-botanical/35 bg-jungle-canvas/90"
                    />
                  ) : null}

                  <span
                    className={cn(
                      "relative z-10 font-mono text-[11px]",
                      isActive ? "text-plumage-botanical" : "text-ink-muted"
                    )}
                  >
                    0{idx + 1}
                  </span>
                  <span className="relative z-10">{ch.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Быстрый переход к другим видам в энциклопедии */}
      {otherGuides.length > 0 ? (
        <div className="bento-surface rounded-3xl p-5 space-y-3">
          <p className="editorial-eyebrow text-ink-muted">
            {t("switchSpeciesTitle")}
          </p>
          <ul className="space-y-2">
            {otherGuides.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/guide/${item.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-subtle bg-jungle-canvas/55 px-3.5 py-2.5 text-xs transition-colors hover:border-plumage-botanical/40"
                >
                  <div>
                    <span className="block font-display font-semibold text-ink-primary">
                      {item.shortName}
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted">
                      {item.latinName}
                    </span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-plumage-botanical" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </aside>
  );
}

/**
 * Визуальные 2D-шкалы характеристик вида, плавно заполняющиеся при попадании в область видимости.
 */
export function SpeciesCharacteristicScales({
  lifespanLabel,
  lifespanYearsNumeric,
  talkingAbility,
  noiseLevel,
  socialityLevel,
  careDifficulty,
  themeAccent,
}: {
  lifespanLabel: string;
  lifespanYearsNumeric: number;
  talkingAbility: number;
  noiseLevel: number;
  socialityLevel: number;
  careDifficulty: number;
  themeAccent: SpeciesGuide["themeAccent"];
}) {
  const t = useTranslations("guideDetail");
  const prefersReducedMotion = useReducedMotion();
  const palette = getGuideAccentPalette(themeAccent);

  const rows = [
    {
      label: t("scaleLifespan"),
      valueLabel: lifespanLabel,
      ratio: Math.min(Math.max(lifespanYearsNumeric / 75, 0.25), 1),
    },
    {
      label: t("scaleSpeech"),
      valueLabel: t("outOfFive", { value: talkingAbility }),
      ratio: talkingAbility / 5,
    },
    {
      label: t("scaleNoise"),
      valueLabel: t("outOfFive", { value: noiseLevel }),
      ratio: noiseLevel / 5,
    },
    {
      label: t("scaleSociality"),
      valueLabel: t("outOfFive", { value: socialityLevel }),
      ratio: socialityLevel / 5,
    },
    {
      label: t("scaleDifficulty"),
      valueLabel: t("outOfFive", { value: careDifficulty }),
      ratio: careDifficulty / 5,
    },
  ];

  return (
    <div className="bento-surface rounded-3xl p-6 sm:p-8 space-y-5">
      {rows.map((row, idx) => (
        <div key={row.label} className="space-y-2">
          <div className="flex items-baseline justify-between gap-4 text-xs sm:text-sm">
            <span className="font-medium text-ink-primary">{row.label}</span>
            <span className={cn("font-mono font-semibold", palette.textClass)}>
              {row.valueLabel}
            </span>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
            <motion.div
              initial={
                prefersReducedMotion
                  ? { scaleX: row.ratio }
                  : { scaleX: 0 }
              }
              whileInView={{ scaleX: row.ratio }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{
                duration: 0.75,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "h-full w-full origin-left rounded-full",
                palette.barClass
              )}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Интерактивный чек-лист «Что подготовить дома до приезда птицы» (локальное состояние без бэкенда).
 */
export function SpeciesInteractiveChecklist({
  items,
  locale,
}: {
  items: ChecklistItem[];
  locale: AppLocale;
}) {
  const t = useTranslations("guideDetail");
  const prefersReducedMotion = useReducedMotion();
  const [checkedMap, setCheckedMap] = useState<Record<number, boolean>>({});

  const completedCount = useMemo(
    () => Object.values(checkedMap).filter(Boolean).length,
    [checkedMap]
  );

  const progressRatio =
    items.length > 0 ? completedCount / items.length : 0;

  const toggleItem = (idx: number) => {
    setCheckedMap((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <div className="bento-surface rounded-3xl p-6 sm:p-8 space-y-6">
      {/* Прогресс-бар готовности дома */}
      <div className="space-y-3 border-b border-subtle pb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink-secondary">{t("checklistSubtitle")}</p>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-plumage-botanical">
              {t("checklistProgress", {
                done: completedCount,
                total: items.length,
              })}
            </span>

            {completedCount > 0 ? (
              <button
                type="button"
                onClick={() => setCheckedMap({})}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted transition-colors hover:text-ink-primary"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{t("checklistReset")}</span>
              </button>
            ) : null}
          </div>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.07]">
          <motion.div
            animate={{ scaleX: progressRatio }}
            initial={{ scaleX: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 260, damping: 28 }
            }
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-plumage-botanical to-plumage-turquoise"
          />
        </div>
      </div>

      {/* Интерактивные пункты чек-листа */}
      <ul className="space-y-3">
        {items.map((entry, idx) => {
          const isChecked = Boolean(checkedMap[idx]);
          const isEssential = entry.priority === "essential";

          return (
            <li key={idx}>
              <button
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                onClick={() => toggleItem(idx)}
                className={cn(
                  "flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-200",
                  isChecked
                    ? "border-plumage-botanical/45 bg-plumage-botanical/[0.07]"
                    : "border-subtle bg-jungle-canvas/60 hover:border-strong"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors",
                    isChecked
                      ? "border-plumage-botanical bg-plumage-botanical text-[#06110D]"
                      : "border-strong bg-jungle-surface text-transparent"
                  )}
                >
                  <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                </span>

                <div className="flex-1 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "font-display text-sm sm:text-base font-semibold transition-colors",
                        isChecked
                          ? "line-through text-ink-secondary"
                          : "text-ink-primary"
                      )}
                    >
                      {entry.item[locale]}
                    </span>

                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                        isEssential
                          ? "bg-plumage-coral/15 text-plumage-coral"
                          : "bg-white/[0.07] text-ink-secondary"
                      )}
                    >
                      {isEssential
                        ? t("priorityEssential")
                        : t("priorityRecommended")}
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed text-ink-secondary">
                    {entry.note[locale]}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * Аккордеон частых вопросов по виду (`FAQ`) с плавной 2D-анимацией раскрытия.
 */
export function SpeciesFaqAccordion({
  faqItems,
  locale,
}: {
  faqItems: SpeciesFaqItem[];
  locale: AppLocale;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="space-y-3">
      {faqItems.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <article
            key={idx}
            className="bento-surface overflow-hidden rounded-3xl"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() =>
                setOpenIndex((prev) => (prev === idx ? -1 : idx))
              }
              className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left"
            >
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-plumage-botanical">
                  Q{idx + 1}
                </span>
                <span className="font-display text-base font-bold leading-snug text-ink-primary sm:text-lg">
                  {faq.question[locale]}
                </span>
              </span>

              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-ink-secondary transition-transform duration-300",
                  isOpen && "rotate-180 text-plumage-botanical"
                )}
              />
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
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-subtle px-5 pb-6 pt-4 sm:px-6 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {faq.answer[locale]}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}
