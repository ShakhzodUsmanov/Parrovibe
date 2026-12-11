"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Camera } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RevealText } from "@/components/ui/RevealText";
import {
  CAIQUE_BEHAVIOR_MOMENTS,
  CAIQUE_VARIETIES,
} from "@/data/caique-varieties";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";

/**
 * Интерактивный атлас рода Каик (Pionites) и фотогалерея уникальных повадок внутри `/guide/caique`:
 * 1. Карточки 3 природных форм (Черноголовый, Рыжеголовый желтобедрый, Зеленобедрый белобрюхий)
 *    с переходом на персональную страницу каждого вида `/guide/caique/[variety]`.
 * 2. Наглядная матрица визуальных отличий (шапочка, клюв, «штанишки», лапки).
 * 3. Фотогалерея «Феномен Каика в кадре»: игры на спине, листовой серфинг и прыжки-приветствия.
 */
export function CaiqueAtlasSection() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("caiqueAtlas");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="caique-atlas"
      className="scroll-mt-28 space-y-20 border-b border-subtle pb-20 pt-14 md:space-y-24 md:pb-24 md:pt-20"
    >
      {/* ====================================================================
          01 • ТРИ ПРИРОДНЫЕ ФОРМЫ РОДА PIONITES
         ==================================================================== */}
      <div>
        <div className="mb-10 max-w-3xl space-y-3">
          <p className="editorial-eyebrow text-[#FF8A5B]">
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

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAIQUE_VARIETIES.map((variety, index) => {
            const [c1, c2, c3] = variety.chromaticColors;

            return (
              <motion.article
                key={variety.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group bento-surface flex flex-col justify-between overflow-hidden rounded-[2rem] p-4 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <div className="relative">
                    <Link
                      href={`/guide/caique/${variety.slug}`}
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
                        {t("naturalSpeciesBadge")}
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
                      href={`/guide/caique/${variety.slug}`}
                      className="block"
                    >
                      <h3 className="font-display text-xl font-bold tracking-tight text-ink-primary transition-colors group-hover:text-plumage-botanical">
                        {variety.name[locale]}
                      </h3>
                    </Link>

                    {/* Быстрый определитель по «штанишкам» и клюву */}
                    <div className="rounded-xl border border-subtle bg-jungle-canvas/70 px-3 py-2 text-xs text-ink-secondary">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        {t("colThighs")}:{" "}
                      </span>
                      <span className="text-ink-primary">
                        {variety.markers.thighColor[locale]}
                      </span>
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
                    href={`/guide/caique/${variety.slug}`}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-strong bg-jungle-surface px-4 py-2.5 text-xs font-semibold text-ink-primary transition-all duration-300 group-hover:border-plumage-botanical group-hover:bg-plumage-botanical group-hover:text-[#06110D]"
                  >
                    <span>{t("openVarietyCta")}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Сводная таблица визуального распознавания 3 видов Каиков */}
        <div className="mt-14 space-y-5">
          <div className="space-y-1.5">
            <p className="editorial-eyebrow text-plumage-botanical">
              {t("matrixEyebrow")}
            </p>
            <h3 className="font-display text-xl font-bold text-ink-primary sm:text-2xl">
              {t("matrixTitle")}
            </h3>
          </div>

          <div className="bento-surface overflow-x-auto rounded-3xl p-2 sm:p-4">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-subtle font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  <th className="p-3.5">{t("colSpecies")}</th>
                  <th className="p-3.5">{t("colCrown")}</th>
                  <th className="p-3.5">{t("colBeak")}</th>
                  <th className="p-3.5">{t("colThighs")}</th>
                  <th className="p-3.5">{t("colFeet")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {CAIQUE_VARIETIES.map((v) => (
                  <tr
                    key={v.id}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="p-3.5 font-display font-bold text-ink-primary">
                      <Link
                        href={`/guide/caique/${v.slug}`}
                        className="inline-flex items-center gap-1.5 hover:text-plumage-botanical"
                      >
                        <span>{v.shortName[locale]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </Link>
                      <span className="block font-mono text-[10px] font-normal italic text-ink-muted">
                        {v.latinName}
                      </span>
                    </td>
                    <td className="max-w-[210px] p-3.5 text-xs leading-relaxed text-ink-secondary">
                      {v.markers.crownColor[locale]}
                    </td>
                    <td className="max-w-[180px] p-3.5 text-xs leading-relaxed text-ink-secondary">
                      {v.markers.beakColor[locale]}
                    </td>
                    <td className="max-w-[210px] p-3.5 text-xs font-medium leading-relaxed text-ink-primary">
                      {v.markers.thighColor[locale]}
                    </td>
                    <td className="p-3.5 text-xs leading-relaxed text-ink-secondary">
                      {v.markers.feetColor[locale]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ====================================================================
          02 • ФОТОГАЛЕРЕЯ ПОВАДОК: «ФЕНОМЕН КАИКА В КАДРЕ»
         ==================================================================== */}
      <div className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-plumage-botanical">
            <Camera className="h-3.5 w-3.5" />
            <span>{t("galleryEyebrow")}</span>
          </span>
          <h3 className="editorial-h2 text-ink-primary">
            {t("galleryTitle")}
          </h3>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {t("gallerySubtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CAIQUE_BEHAVIOR_MOMENTS.map((moment, idx) => (
            <motion.article
              key={moment.id}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bento-surface flex flex-col justify-between overflow-hidden rounded-[2rem] p-4"
            >
              <div className="space-y-4">
                <MediaFrame
                  src={moment.image.src}
                  alt={moment.image.alt[locale]}
                  aspectRatio="16:9"
                  formatHint={moment.image.formatHint}
                  accent="coral"
                  badge={`0${idx + 1} • ${moment.tag[locale]}`}
                  compactPlaceholder
                  className="rounded-2xl"
                />

                <div className="space-y-2 px-1.5 pb-2">
                  <h4 className="font-display text-lg font-bold leading-snug text-ink-primary">
                    {moment.title[locale]}
                  </h4>
                  <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {moment.description[locale]}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
