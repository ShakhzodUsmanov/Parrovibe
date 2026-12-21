"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RevealText } from "@/components/ui/RevealText";
import {
  COCKATOO_GROUPS,
  COCKATOO_VARIETIES,
  type CockatooGroupId,
  type CockatooVarietyGuide,
} from "@/data/cockatoo-varieties";
import type { RatingScale } from "@/data/species-guide";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type CockatooFilterTab = "all" | CockatooGroupId;

function ChromaticMiniMeter({
  value,
  hexColor,
}: {
  value: RatingScale;
  hexColor: string;
}) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((step) => (
        <span
          key={step}
          className="h-1.5 w-3 rounded-full"
          style={{
            backgroundColor:
              step <= value ? hexColor : "rgba(255, 255, 255, 0.1)",
          }}
        />
      ))}
    </span>
  );
}

/**
 * Атлас семейства Какаду (Cacatuidae) внутри обобщенной страницы `/guide/cockatoo`.
 * Использует строго штатные компоненты и паттерны проекта (`MacawAtlasSection`):
 * - Переключатель по 5 логическим таксономическим группам (`role="tablist"` + `layoutId`).
 * - Структурированный вывод групп (подсемейств и родовых групп) с карточками всех 15 видов,
 *   их подвидами / цветовыми мутациями и обиходными синонимами.
 * - Сводная сравнительная таблица всех 15 видов семейства Cacatuidae.
 */
export function CockatooAtlasSection() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("cockatooAtlas");
  const prefersReducedMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState<CockatooFilterTab>("all");

  const visibleGroups = useMemo(() => {
    if (activeTab === "all") {
      return COCKATOO_GROUPS;
    }
    return COCKATOO_GROUPS.filter((group) => group.id === activeTab);
  }, [activeTab]);

  const filteredForMatrix = useMemo<CockatooVarietyGuide[]>(() => {
    if (activeTab === "all") {
      return COCKATOO_VARIETIES;
    }
    return COCKATOO_VARIETIES.filter((item) => item.groupId === activeTab);
  }, [activeTab]);

  const getSubspeciesBadgeLabel = (variety: CockatooVarietyGuide): string => {
    if (variety.subspeciesMode === "mutations") {
      return t("mutationsCountBadge", { count: variety.subspeciesList.length });
    }
    if (variety.isMonotypic) {
      return t("monotypicShortBadge");
    }
    return t("subspeciesCountBadge", { count: variety.subspeciesList.length });
  };

  const tabs: Array<{ key: CockatooFilterTab; label: string }> = [
    {
      key: "all",
      label: t("tabAll", { count: COCKATOO_VARIETIES.length }),
    },
    ...COCKATOO_GROUPS.map((group) => ({
      key: group.id as CockatooFilterTab,
      label: group.shortTabLabel[locale],
    })),
  ];

  return (
    <section
      id="cockatoo-atlas"
      className="scroll-mt-28 border-b border-subtle pb-20 pt-14 md:pb-24 md:pt-20"
    >
      {/* Шапка Атласа семейства Какаду + штатные pill-вкладки 5 групп */}
      <div className="mb-12 space-y-6">
        <div className="max-w-3xl space-y-3">
          <p className="editorial-eyebrow text-plumage-botanical">
            {t("atlasEyebrow")}
          </p>
          <RevealText
            as="h2"
            text={t("atlasTitle")}
            mode="words"
            className="editorial-h2 text-ink-primary"
          />
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {t("atlasSubtitle")}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t("atlasTitle")}
          className="inline-flex flex-wrap items-center gap-1.5 rounded-3xl border border-subtle bg-jungle-surface/85 p-1.5"
        >
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "relative z-10 rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors",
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
                        : "cockatoo-atlas-filter-pill"
                    }
                    transition={{ type: "spring", stiffness: 370, damping: 30 }}
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full bg-plumage-botanical"
                  />
                ) : null}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Структурированный вывод по 5 логическим группам (подсемействам и родам) */}
      <LayoutGroup>
        <div className="space-y-16">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => {
              const groupSpecies = COCKATOO_VARIETIES.filter(
                (v) => v.groupId === group.id
              );

              return (
                <motion.div
                  key={group.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 16 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -10 }
                  }
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  {/* Заголовок таксономической группы */}
                  <div className="rounded-3xl border border-subtle bg-jungle-surface/60 p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-plumage-botanical">
                        {group.romanIndex} • {group.taxonomyLabel}
                      </span>
                      <span className="rounded-full border border-subtle bg-jungle-canvas/75 px-3 py-0.5 font-mono text-[11px] text-ink-secondary">
                        {t("speciesInGroupCount", {
                          count: groupSpecies.length,
                        })}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-ink-primary sm:text-2xl">
                      {group.title[locale]}
                    </h3>
                    <p className="mt-2 max-w-4xl text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {group.description[locale]}
                    </p>
                  </div>

                  {/* Сетка карточек видов внутри группы */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {groupSpecies.map((variety) => {
                      const [c1, c2, c3] = variety.chromaticColors;

                      return (
                        <article
                          key={variety.id}
                          className="group bento-surface flex flex-col justify-between overflow-hidden rounded-[2rem] p-4 transition-transform duration-500 ease-editorial hover:-translate-y-1.5"
                        >
                          <div className="space-y-4">
                            <div className="relative">
                              <Link
                                href={`/guide/cockatoo/${variety.slug}`}
                                className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plumage-botanical"
                              >
                                <MediaFrame
                                  src={variety.heroImage.src}
                                  alt={variety.heroImage.alt[locale]}
                                  aspectRatio="16:9"
                                  formatHint={variety.heroImage.formatHint}
                                  accent={variety.themeAccent}
                                  compactPlaceholder
                                  className="rounded-2xl"
                                  imageClassName="object-cover object-[72%_center]"
                                />
                              </Link>

                              <div className="pointer-events-none absolute inset-x-3 top-3 z-30 flex items-center justify-between gap-2">
                                <span className="glass-deep rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink-primary">
                                  {variety.indexNumber}
                                </span>

                                <span
                                  className="rounded-full border px-3 py-0.5 font-mono text-[10px] font-semibold backdrop-blur-md"
                                  style={{
                                    borderColor: `${c1}66`,
                                    backgroundColor: "rgba(6, 17, 13, 0.86)",
                                    color: c1,
                                  }}
                                >
                                  {getSubspeciesBadgeLabel(variety)}
                                </span>
                              </div>
                            </div>

                            <div className="space-y-2.5 px-1.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="truncate font-mono text-[11px] italic text-ink-muted">
                                  {variety.latinName}
                                </span>

                                <span
                                  className="inline-flex shrink-0 items-center gap-1"
                                  aria-hidden="true"
                                >
                                  <span
                                    className="h-2.5 w-2.5 rounded-full"
                                    style={{ backgroundColor: c1 }}
                                  />
                                  <span
                                    className="h-2.5 w-2.5 rounded-full"
                                    style={{ backgroundColor: c2 }}
                                  />
                                  <span
                                    className="h-2.5 w-2.5 rounded-full"
                                    style={{ backgroundColor: c3 }}
                                  />
                                </span>
                              </div>

                              <Link
                                href={`/guide/cockatoo/${variety.slug}`}
                                className="block"
                              >
                                <h4 className="font-display text-xl font-bold tracking-tight text-ink-primary transition-colors group-hover:text-plumage-botanical">
                                  {variety.name[locale]}
                                </h4>
                              </Link>

                              {/* Обиходные названия / теги и краткая сводка подвидов или мутаций */}
                              <div className="space-y-1.5 rounded-xl border border-subtle bg-jungle-canvas/70 px-3 py-2.5 text-xs">
                                <p className="line-clamp-1 text-[11px] text-ink-muted">
                                  {variety.synonyms[locale]}
                                </p>
                                {variety.isMonotypic &&
                                variety.subspeciesMode === "monotypic" ? (
                                  <p className="font-mono text-[11px] text-ink-primary">
                                    {t("monotypicCardNote")}
                                  </p>
                                ) : (
                                  <p className="line-clamp-2 font-mono text-[11px] text-plumage-botanical">
                                    {variety.subspeciesList
                                      .map(
                                        (sub) => sub.commonTitle[locale]
                                      )
                                      .join(" • ")}
                                  </p>
                                )}
                              </div>

                              <p className="line-clamp-3 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                                {variety.heroQuote[locale]}
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 space-y-3 border-t border-subtle px-1.5 pt-4">
                            <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted tabular-nums">
                              <span>{variety.bodyLength[locale]}</span>
                              <span>•</span>
                              <span>{variety.weight[locale]}</span>
                              <span>•</span>
                              <span>{variety.lifespan[locale]}</span>
                            </div>

                            <Link
                              href={`/guide/cockatoo/${variety.slug}`}
                              className="flex w-full items-center justify-center gap-2 rounded-full border border-strong bg-jungle-surface px-4 py-2.5 text-xs font-semibold text-ink-primary transition-all duration-300 group-hover:border-plumage-botanical group-hover:bg-plumage-botanical group-hover:text-[#06110D]"
                            >
                              <span>{t("openVarietyCta")}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </LayoutGroup>

      {/* Сводная сравнительная таблица видов семейства Какаду */}
      <div className="mt-16 space-y-6">
        <div className="space-y-2">
          <p className="editorial-eyebrow text-plumage-turquoise">
            {t("matrixEyebrow")}
          </p>
          <h3 className="font-display text-xl font-bold text-ink-primary sm:text-2xl">
            {t("matrixTitle")}
          </h3>
        </div>

        <div className="bento-surface overflow-x-auto rounded-3xl p-2 sm:p-4">
          <table className="w-full min-w-[860px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-subtle font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                <th className="p-3.5">{t("colSpecies")}</th>
                <th className="p-3.5">{t("colGroup")}</th>
                <th className="p-3.5">{t("colDimensions")}</th>
                <th className="p-3.5">{t("colNoise")}</th>
                <th className="p-3.5">{t("colDifficulty")}</th>
                <th className="p-3.5">{t("colSubspeciesAndStatus")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filteredForMatrix.map((v) => {
                const [primaryHex] = v.chromaticColors;
                const groupMeta = COCKATOO_GROUPS.find(
                  (g) => g.id === v.groupId
                );

                return (
                  <tr
                    key={v.id}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="p-3.5 font-display font-bold text-ink-primary">
                      <Link
                        href={`/guide/cockatoo/${v.slug}`}
                        className="inline-flex items-center gap-1.5 hover:text-plumage-botanical"
                      >
                        <span>{v.shortName[locale]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </Link>
                      <span className="block font-mono text-[10px] font-normal italic text-ink-muted">
                        {v.latinName}
                      </span>
                    </td>
                    <td className="p-3.5 font-mono text-xs text-ink-secondary">
                      {groupMeta
                        ? `${groupMeta.romanIndex} • ${groupMeta.taxonomyLabel}`
                        : v.groupId}
                    </td>
                    <td className="p-3.5 font-mono text-xs text-ink-primary tabular-nums">
                      {v.bodyLength[locale]}
                      <span className="block text-ink-muted">
                        {v.weight[locale]}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <ChromaticMiniMeter
                        value={v.noiseLevel}
                        hexColor={primaryHex}
                      />
                    </td>
                    <td className="p-3.5">
                      <ChromaticMiniMeter
                        value={v.careDifficulty}
                        hexColor={primaryHex}
                      />
                    </td>
                    <td className="max-w-xs p-3.5 text-xs leading-relaxed text-ink-secondary">
                      <span className="block font-medium text-ink-primary">
                        {getSubspeciesBadgeLabel(v)}
                      </span>
                      <span className="text-[11px] text-ink-muted">
                        {v.conservationStatus[locale]}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
