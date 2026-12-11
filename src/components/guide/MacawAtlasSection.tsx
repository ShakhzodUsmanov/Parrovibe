"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, GitFork } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RevealText } from "@/components/ui/RevealText";
import {
  MACAW_VARIETIES,
  type MacawVarietyGuide,
} from "@/data/macaw-varieties";
import type { RatingScale } from "@/data/species-guide";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type AtlasFilterTab = "all" | "pure" | "hybrids";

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
 * Атлас рода Ара внутри обобщенной страницы `/guide/ara`:
 * - Интерактивный фильтр: Все Ара (7) • Природные виды (4) • Гибридные Ара F1 / F2 (3).
 * - Крупные портретные карточки с реальными Dark Jungle фото, генетической формулой для гибридов
 *   и переходом на персональную страницу каждого вида `/guide/ara/[variety]`.
 * - Сводная сравнительная таблица всех видов и гибридов Ара между собой.
 */
export function MacawAtlasSection() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("macawAtlas");
  const prefersReducedMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState<AtlasFilterTab>("all");

  const filteredVarieties = useMemo<MacawVarietyGuide[]>(() => {
    if (activeTab === "pure") {
      return MACAW_VARIETIES.filter((item) => item.lineage === "pure");
    }
    if (activeTab === "hybrids") {
      return MACAW_VARIETIES.filter((item) => item.lineage !== "pure");
    }
    return MACAW_VARIETIES;
  }, [activeTab]);

  const getLineageBadgeLabel = (lineage: MacawVarietyGuide["lineage"]) => {
    if (lineage === "pure") return t("pureBadge");
    if (lineage === "hybrid_f1") return t("hybridF1Badge");
    return t("hybridF2Badge");
  };

  const tabs: Array<{ key: AtlasFilterTab; label: string }> = [
    { key: "all", label: t("tabAll") },
    { key: "pure", label: t("tabPure") },
    { key: "hybrids", label: t("tabHybrids") },
  ];

  return (
    <section
      id="macaw-atlas"
      className="scroll-mt-28 border-b border-subtle pb-20 pt-14 md:pb-24 md:pt-20"
    >
      {/* Шапка Атласа видов и гибридов Ара + вкладки фильтрации */}
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl space-y-3">
          <p className="editorial-eyebrow text-plumage-turquoise">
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
          className="inline-flex flex-wrap items-center gap-1.5 self-start rounded-full border border-subtle bg-jungle-surface/85 p-1.5"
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
                        : "macaw-atlas-filter-pill"
                    }
                    transition={{ type: "spring", stiffness: 370, damping: 30 }}
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full bg-plumage-botanical shadow-botanical-glow"
                  />
                ) : null}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Сетка портретных карточек видов и гибридов Ара */}
      <LayoutGroup>
        <motion.div
          layout={!prefersReducedMotion}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredVarieties.map((variety) => {
              const [c1, c2, c3] = variety.chromaticColors;

              return (
                <motion.article
                  key={variety.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.97, y: 18 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="group bento-surface flex flex-col justify-between overflow-hidden rounded-[2rem] p-4 transition-transform duration-500 ease-editorial hover:-translate-y-1.5"
                >
                  <div className="space-y-4">
                    {/* Широкоформатный темный портрет вида */}
                    <div className="relative">
                      <Link
                        href={`/guide/ara/${variety.slug}`}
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

                      {/* Плавающий индекс и тип (Природный вид / Гибрид F1 / F2) */}
                      <div className="pointer-events-none absolute inset-x-3 top-3 z-30 flex items-center justify-between gap-2">
                        <span className="glass-deep rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink-primary">
                          {variety.indexNumber}
                        </span>

                        <span
                          className="rounded-full border px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md"
                          style={{
                            borderColor: `${c1}66`,
                            backgroundColor: "rgba(6, 17, 13, 0.84)",
                            color: c1,
                          }}
                        >
                          {getLineageBadgeLabel(variety.lineage)}
                        </span>
                      </div>
                    </div>

                    {/* Заголовок, таксономия/формула родителей и спектр оперения */}
                    <div className="px-1.5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-mono text-[11px] italic text-ink-muted">
                          {variety.latinOrFormula}
                        </span>

                        {/* 3 цветовых маркера спектра пера */}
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
                        href={`/guide/ara/${variety.slug}`}
                        className="block"
                      >
                        <h3 className="font-display text-xl font-bold tracking-tight text-ink-primary transition-colors group-hover:text-plumage-botanical">
                          {variety.name[locale]}
                        </h3>
                      </Link>

                      {/* Для гибридов показываем наглядную формулу родителей */}
                      {variety.parentage ? (
                        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-subtle bg-jungle-canvas/70 px-3 py-2 font-mono text-[11px] text-ink-secondary">
                          <GitFork className="h-3 w-3 shrink-0 text-plumage-coral" />
                          <span className="text-ink-primary">
                            {variety.parentage.parentAName[locale]}
                          </span>
                          <span className="text-plumage-coral">×</span>
                          <span className="text-ink-primary">
                            {variety.parentage.parentBName[locale]}
                          </span>
                        </div>
                      ) : null}

                      <p className="line-clamp-3 text-xs sm:text-sm leading-relaxed text-ink-secondary">
                        {variety.heroQuote[locale]}
                      </p>
                    </div>
                  </div>

                  {/* Нижняя строка габаритов и кнопки перехода */}
                  <div className="mt-5 space-y-3 border-t border-subtle px-1.5 pt-4">
                    <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted">
                      <span>{variety.bodyLength[locale]}</span>
                      <span>•</span>
                      <span>{variety.weight[locale]}</span>
                      <span>•</span>
                      <span>{variety.lifespan[locale]}</span>
                    </div>

                    <Link
                      href={`/guide/ara/${variety.slug}`}
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-strong bg-jungle-surface px-4 py-2.5 text-xs font-semibold text-ink-primary transition-all duration-300 group-hover:border-plumage-botanical group-hover:bg-plumage-botanical group-hover:text-[#06110D]"
                    >
                      <span>{t("openVarietyCta")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>

      {/* Сводная сравнительная таблица всех видов и гибридов Ара */}
      <div className="mt-16 space-y-6">
        <div className="space-y-2">
          <p className="editorial-eyebrow text-plumage-coral">
            {t("matrixEyebrow")}
          </p>
          <h3 className="font-display text-xl font-bold text-ink-primary sm:text-2xl">
            {t("matrixTitle")}
          </h3>
        </div>

        <div className="bento-surface overflow-x-auto rounded-3xl p-2 sm:p-4">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-subtle font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                <th className="p-3.5">{t("colVariety")}</th>
                <th className="p-3.5">{t("colLineage")}</th>
                <th className="p-3.5">{t("colDimensions")}</th>
                <th className="p-3.5">{t("colGentleness")}</th>
                <th className="p-3.5">{t("colSpeech")}</th>
                <th className="p-3.5">{t("colKeyMarker")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {MACAW_VARIETIES.map((v) => {
                const [primaryHex] = v.chromaticColors;
                return (
                  <tr
                    key={v.id}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="p-3.5 font-display font-bold text-ink-primary">
                      <Link
                        href={`/guide/ara/${v.slug}`}
                        className="inline-flex items-center gap-1.5 hover:text-plumage-botanical"
                      >
                        <span>{v.shortName[locale]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </Link>
                      <span className="block font-mono text-[10px] font-normal italic text-ink-muted">
                        {v.latinOrFormula}
                      </span>
                    </td>
                    <td className="p-3.5 font-mono text-xs text-ink-secondary">
                      {getLineageBadgeLabel(v.lineage)}
                    </td>
                    <td className="p-3.5 font-mono text-xs text-ink-primary">
                      {v.bodyLength[locale]}
                      <span className="block text-ink-muted">
                        {v.weight[locale]}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <ChromaticMiniMeter
                        value={v.gentlenessScore}
                        hexColor={primaryHex}
                      />
                    </td>
                    <td className="p-3.5">
                      <ChromaticMiniMeter
                        value={v.talkingAbility}
                        hexColor={primaryHex}
                      />
                    </td>
                    <td className="max-w-xs p-3.5 text-xs leading-relaxed text-ink-secondary">
                      {v.plumageSignature[0][locale]}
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
