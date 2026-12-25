"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RevealText } from "@/components/ui/RevealText";
import { IMAGE_BLUR_MANIFEST } from "@/data/image-manifest.generated";
import {
  JACO_GALLERY_ITEMS,
  JACO_VARIETIES,
  type JacoGalleryCategory,
  type JacoGalleryItem,
} from "@/data/jaco-varieties";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type GalleryFilterKey = "all" | JacoGalleryCategory;

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Атлас рода Жако (Psittacus) и интерактивная журнальная фотогалерея внутри `/guide/jaco`:
 * 1. Карточки 3 ключевых представителей: Краснохвостый (Конголезский), Бурохвостый (Тимне)
 *    и редкий Королевский жако (Red-Factor) с переходом на `/guide/jaco/[variety]`.
 * 2. Сводная таблица визуальных отличий (перо, клюв, хвост, глаза/созревание).
 * 3. Асимметричная Bento-галерея из 6 фотографий с фильтрацией по рубрикам и полноэкранным Lightbox-просмотром.
 */
export function JacoAtlasSection() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("jacoAtlas");
  const prefersReducedMotion = useReducedMotion();
  const { lenis } = useSmoothScroll();

  const [galleryTab, setGalleryTab] = useState<GalleryFilterKey>("all");
  const [activeSlideId, setActiveSlideId] = useState<string | null>(null);

  const filteredGallery = useMemo<JacoGalleryItem[]>(() => {
    if (galleryTab === "all") {
      return JACO_GALLERY_ITEMS;
    }
    return JACO_GALLERY_ITEMS.filter((item) => item.category === galleryTab);
  }, [galleryTab]);

  const activeLightboxIndex = useMemo(() => {
    if (!activeSlideId) return -1;
    return JACO_GALLERY_ITEMS.findIndex((item) => item.id === activeSlideId);
  }, [activeSlideId]);

  const activeSlide =
    activeLightboxIndex >= 0 ? JACO_GALLERY_ITEMS[activeLightboxIndex] : null;

  const closeLightbox = useCallback(() => {
    setActiveSlideId(null);
  }, []);

  const stepLightbox = useCallback(
    (direction: -1 | 1) => {
      if (activeLightboxIndex < 0) return;
      const nextIndex =
        (activeLightboxIndex + direction + JACO_GALLERY_ITEMS.length) %
        JACO_GALLERY_ITEMS.length;
      setActiveSlideId(JACO_GALLERY_ITEMS[nextIndex].id);
    },
    [activeLightboxIndex]
  );

  useEffect(() => {
    if (!activeSlide) {
      lenis?.start();
      document.body.style.overflow = "";
      return;
    }

    lenis?.stop();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        stepLightbox(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [activeSlide, closeLightbox, stepLightbox, lenis]);

  const galleryTabs: Array<{ key: GalleryFilterKey; label: string }> = [
    { key: "all", label: t("galleryTabAll", { count: JACO_GALLERY_ITEMS.length }) },
    { key: "comparison", label: t("galleryTabComparison") },
    { key: "behavior", label: t("galleryTabBehavior") },
    { key: "royal", label: t("galleryTabRoyal") },
  ];

  return (
    <section
      id="jaco-atlas"
      className="scroll-mt-28 space-y-20 border-b border-subtle pb-20 pt-14 md:space-y-24 md:pb-24 md:pt-20"
    >
      {/* ====================================================================
          01 • ТРИ ПРЕДСТАВИТЕЛЯ ЖАКО: КРАСНОХВОСТЫЙ, БУРОХВОСТЫЙ И КОРОЛЕВСКИЙ
         ==================================================================== */}
      <div>
        <div className="mb-10 max-w-3xl space-y-3">
          <p className="editorial-eyebrow text-plumage-coral">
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
          {JACO_VARIETIES.map((variety, index) => {
            const [c1, c2, c3] = variety.chromaticColors;
            const badgeLabel =
              variety.taxonomyType === "wild_species"
                ? t("wildSpeciesBadge")
                : t("rareMutationBadge");

            return (
              <motion.article
                key={variety.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                  ease: EASE_OUT,
                }}
                className="group bento-surface flex flex-col justify-between overflow-hidden rounded-[2rem] p-4 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <div className="relative">
                    <Link
                      href={`/guide/jaco/${variety.slug}`}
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
                        {badgeLabel}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5 px-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[11px] italic text-ink-muted">
                        {variety.latinOrLineage}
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
                      href={`/guide/jaco/${variety.slug}`}
                      className="block"
                    >
                      <h3 className="font-display text-xl font-bold tracking-tight text-ink-primary transition-colors group-hover:text-plumage-botanical">
                        {variety.name[locale]}
                      </h3>
                    </Link>

                    <div className="rounded-xl border border-subtle bg-jungle-canvas/70 px-3 py-2 text-xs text-ink-secondary">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        {t("colTail")}:{" "}
                      </span>
                      <span className="text-ink-primary">
                        {variety.markers.tailColor[locale]}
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
                    href={`/guide/jaco/${variety.slug}`}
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

        {/* Таблица-определитель: Краснохвостый vs Бурохвостый vs Королевский */}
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
            <table className="w-full min-w-[780px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-subtle font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  <th className="p-3.5">{t("colVariety")}</th>
                  <th className="p-3.5">{t("colPlumage")}</th>
                  <th className="p-3.5">{t("colBeak")}</th>
                  <th className="p-3.5">{t("colTail")}</th>
                  <th className="p-3.5">{t("colDimensions")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {JACO_VARIETIES.map((v) => (
                  <tr
                    key={v.id}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="p-3.5 font-display font-bold text-ink-primary">
                      <Link
                        href={`/guide/jaco/${v.slug}`}
                        className="inline-flex items-center gap-1.5 hover:text-plumage-botanical"
                      >
                        <span>{v.shortName[locale]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </Link>
                      <span className="block font-mono text-[10px] font-normal italic text-ink-muted">
                        {v.latinOrLineage}
                      </span>
                    </td>
                    <td className="max-w-[220px] p-3.5 text-xs leading-relaxed text-ink-secondary">
                      {v.markers.plumageTone[locale]}
                    </td>
                    <td className="max-w-[210px] p-3.5 text-xs font-medium leading-relaxed text-ink-primary">
                      {v.markers.beakSignature[locale]}
                    </td>
                    <td className="max-w-[190px] p-3.5 text-xs leading-relaxed text-ink-secondary">
                      {v.markers.tailColor[locale]}
                    </td>
                    <td className="p-3.5 font-mono text-xs text-ink-primary tabular-nums">
                      {v.bodyLength[locale]}
                      <span className="block text-ink-muted">
                        {v.weight[locale]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ====================================================================
          02 • ИНТЕРАКТИВНАЯ ФОТОГАЛЕРЕЯ ЖАКО С ПОЛНОЭКРАННЫМ LIGHTBOX
         ==================================================================== */}
      <div id="jaco-gallery" className="scroll-mt-28 space-y-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-plumage-coral">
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

          {/* Спокойный переключатель рубрик галереи (вложенный радиус 12px -> 8px) */}
          <div
            role="tablist"
            aria-label={t("galleryTitle")}
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-white/[0.08] bg-[#0B1712]/90 p-1"
          >
            {galleryTabs.map((tab) => {
              const isSelected = galleryTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setGalleryTab(tab.key)}
                  className={cn(
                    "rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
                    isSelected
                      ? "bg-[#192D24] text-ink-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                      : "text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Журнальная Bento-раскладка фотографий */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {filteredGallery.map((item, idx) => {
            const isWideInAllView =
              galleryTab === "all" && Boolean(item.featuredSpan);

            return (
              <motion.article
                key={item.id}
                layout={!prefersReducedMotion}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: EASE_OUT,
                }}
                className={cn(
                  "group bento-surface flex flex-col justify-between overflow-hidden rounded-[2rem] p-4",
                  isWideInAllView ? "lg:col-span-7" : "lg:col-span-5",
                  galleryTab !== "all" && "lg:col-span-6"
                )}
              >
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setActiveSlideId(item.id)}
                    aria-label={`${t("openLightboxLabel")}: ${item.title[locale]}`}
                    className="relative block w-full overflow-hidden rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                  >
                    <MediaFrame
                      src={item.image.src}
                      alt={item.image.alt[locale]}
                      aspectRatio="16:9"
                      formatHint={item.image.formatHint}
                      accent="coral"
                      compactPlaceholder
                      className="rounded-2xl"
                    />

                    {/* Тихая кнопка увеличения в правом верхнем углу */}
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 z-30 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.12] bg-[#06110D]/80 text-ink-secondary backdrop-blur-md transition-colors duration-150 group-hover:border-white/[0.24] group-hover:text-ink-primary"
                    >
                      <Maximize2 className="h-4 w-4 stroke-[1.75]" />
                    </span>
                  </button>

                  <div className="space-y-2 px-1.5 pb-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-plumage-coral">
                        {item.tag[locale]}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {t("openLightboxHint")}
                      </span>
                    </div>

                    <h4 className="font-display text-lg font-bold leading-snug text-ink-primary sm:text-xl">
                      {item.title[locale]}
                    </h4>

                    <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {item.caption[locale]}
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-subtle px-1.5 pt-3 font-mono text-[11px] text-ink-muted">
                  {item.ornithologyNote[locale]}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
          ПОЛНОЭКРАННЫЙ LIGHTBOX-ПРОСМОТРЩИК ГАЛЕРЕИ ЖАКО
         ==================================================================== */}
      <AnimatePresence>
        {activeSlide ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeSlide.title[locale]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#06110D]/96 p-4 backdrop-blur-xl sm:p-6 lg:p-8"
          >
            {/* Верхняя панель: счетчик кадров и кнопка закрытия */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <span className="rounded-lg border border-white/[0.1] bg-[#0D1D16] px-3 py-1 font-mono text-xs text-ink-primary tabular-nums">
                  0{activeLightboxIndex + 1} / 0{JACO_GALLERY_ITEMS.length}
                </span>
                <span className="hidden text-xs text-ink-secondary sm:inline">
                  {activeSlide.tag[locale]}
                </span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label={t("closeLightboxLabel")}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-[#0D1D16] text-ink-primary transition-colors hover:bg-[#152B22]"
              >
                <X className="h-4 w-4 stroke-[1.75]" />
              </button>
            </div>

            {/* Центральный кадр + кнопки переключения */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-5 lg:grid-cols-12"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#091712] lg:col-span-8">
                <Image
                  src={activeSlide.image.src}
                  alt={activeSlide.image.alt[locale]}
                  fill
                  quality={82}
                  sizes="(max-width: 1024px) 100vw, 68vw"
                  placeholder={
                    IMAGE_BLUR_MANIFEST[activeSlide.image.src]
                      ? "blur"
                      : "empty"
                  }
                  blurDataURL={IMAGE_BLUR_MANIFEST[activeSlide.image.src]}
                  className="object-cover"
                />

                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label={t("prevPhotoLabel")}
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.14] bg-[#06110D]/80 text-ink-primary backdrop-blur-md transition-colors hover:bg-[#12261E]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label={t("nextPhotoLabel")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.14] bg-[#06110D]/80 text-ink-primary backdrop-blur-md transition-colors hover:bg-[#12261E]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#0B1A14] p-5 sm:p-6 lg:col-span-4">
                <span className="font-mono text-xs text-plumage-coral">
                  {activeSlide.tag[locale]}
                </span>
                <h4 className="font-display text-xl font-bold leading-snug text-ink-primary">
                  {activeSlide.title[locale]}
                </h4>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {activeSlide.caption[locale]}
                </p>
                <p className="border-t border-white/[0.08] pt-3 font-mono text-xs leading-relaxed text-ink-muted">
                  {activeSlide.ornithologyNote[locale]}
                </p>
              </div>
            </div>

            {/* Нижняя лента миниатюр всех 6 кадров */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-6xl items-center justify-center gap-2 overflow-x-auto pb-1 pt-2"
            >
              {JACO_GALLERY_ITEMS.map((thumb, idx) => {
                const isCurrent = thumb.id === activeSlide.id;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setActiveSlideId(thumb.id)}
                    aria-label={`0${idx + 1}: ${thumb.title[locale]}`}
                    className={cn(
                      "relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition-all",
                      isCurrent
                        ? "border-[#F4F7F5] opacity-100 ring-2 ring-white/30"
                        : "border-white/[0.08] opacity-50 hover:opacity-85"
                    )}
                  >
                    <Image
                      src={thumb.image.src}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
