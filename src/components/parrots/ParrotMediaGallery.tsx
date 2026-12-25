"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Play,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { MediaFrame, type MediaAccent } from "@/components/ui/MediaFrame";
import type { ParrotVideoPreview } from "@/data/parrots";
import type { AppLocale, MediaAsset, ParrotSpeciesId } from "@/data/types";
import { cn } from "@/lib/utils";

interface ParrotMediaGalleryProps {
  gallery: MediaAsset[];
  videoPreview: ParrotVideoPreview;
  species: ParrotSpeciesId;
  locale: AppLocale;
  telegramVideoInquiryHref: string;
}

type GallerySlide =
  | {
      kind: "photo";
      id: string;
      src: string;
      alt: string;
      formatHint: string;
    }
  | {
      kind: "video";
      id: string;
      src: string;
      posterSrc: string;
      duration: string;
      caption: string;
      formatHint: string;
    };

const SPECIES_ACCENT: Record<ParrotSpeciesId, MediaAccent> = {
  jaco: "coral",
  ara: "turquoise",
  cockatoo: "botanical",
  caique: "coral",
  lori: "coral",
};

/**
 * Легкая интерактивная фото/видео-галерея детальной карточки попугая (`/parrots/[slug]`):
 * - Плавный 2D crossfade без сторонних библиотек.
 * - Поддержка клика по миниатюрам, стрелок клавиатуры и свайпа пальцем на мобильных.
 * - Слот живого видео (автоматически воспроизводит MP4 при наличии файла в `/public/images/parrots/...`,
 *   либо показывает стильный Dark Jungle превью-экран с кнопкой запроса свежего видео в Telegram).
 */
export function ParrotMediaGallery({
  gallery,
  videoPreview,
  species,
  locale,
  telegramVideoInquiryHref,
}: ParrotMediaGalleryProps) {
  const tDetail = useTranslations("parrotDetail");
  const tPlaceholders = useTranslations("placeholders");
  const prefersReducedMotion = useReducedMotion();

  const slides = useMemo<GallerySlide[]>(() => {
    const photoSlides: GallerySlide[] = gallery.map((item, idx) => ({
      kind: "photo",
      id: `photo-${idx}-${item.src}`,
      src: item.src,
      alt: item.alt[locale],
      formatHint: item.formatHint,
    }));

    const videoSlide: GallerySlide = {
      kind: "video",
      id: `video-${videoPreview.src}`,
      src: videoPreview.src,
      posterSrc: videoPreview.posterSrc,
      duration: videoPreview.duration,
      caption: videoPreview.caption[locale],
      formatHint: videoPreview.formatHint,
    };

    return [...photoSlides, videoSlide];
  }, [gallery, videoPreview, locale]);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [videoReady, setVideoReady] = useState<boolean>(false);
  const [videoFailed, setVideoFailed] = useState<boolean>(false);

  const pointerStartX = useRef<number | null>(null);
  const accent = SPECIES_ACCENT[species];
  const currentSlide = slides[activeIndex] ?? slides[0];

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) {
      return;
    }
    const deltaX = event.clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(deltaX) > 44) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label="Parrot photo and video gallery"
      className="space-y-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plumage-botanical rounded-3xl"
    >
      {/* Главная сцена 4:5 */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative overflow-hidden rounded-3xl border border-subtle bg-jungle-card touch-pan-y"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 1.015 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {currentSlide.kind === "photo" ? (
              <MediaFrame
                src={currentSlide.src}
                alt={currentSlide.alt}
                aspectRatio="4:5"
                formatHint={currentSlide.formatHint}
                accent={accent}
                priority
                className="border-0 rounded-none"
              />
            ) : (
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-br from-[#133225] via-[#0B1D16] to-[#06110D]">
                {/* Нативный HTML5 видеоплеер (показывается автоматически, когда файл MP4 положен в /public/images/parrots/...) */}
                {!videoFailed ? (
                  <video
                    src={currentSlide.src}
                    poster={currentSlide.posterSrc}
                    controls
                    playsInline
                    preload="metadata"
                    onLoadedMetadata={() => setVideoReady(true)}
                    onError={() => setVideoFailed(true)}
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover",
                      videoReady
                        ? "z-20 opacity-100"
                        : "pointer-events-none opacity-0"
                    )}
                  />
                ) : null}

                {/* Дизайнерский Dark Jungle экран видео-превью (пока реальный MP4 еще не загружен) */}
                {!videoReady ? (
                  <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-2">
                      <span className="glass-deep inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-plumage-coral">
                        <Film className="h-3.5 w-3.5" />
                        <span>{tDetail("videoSlotBadge")}</span>
                      </span>

                      <span className="glass-deep rounded-full px-3 py-1 font-mono text-xs text-ink-primary">
                        {currentSlide.duration}
                      </span>
                    </div>

                    {/* Центральный знак Play + заголовок живого ролика */}
                    <div className="my-auto flex flex-col items-center text-center space-y-4 px-2">
                      <span className="flex h-20 w-20 items-center justify-center rounded-full border border-plumage-coral/45 bg-plumage-coral/15 text-plumage-coral shadow-coral-glow">
                        <Play className="h-8 w-8 translate-x-0.5 fill-current" />
                      </span>

                      <p className="max-w-md font-display text-lg font-bold leading-snug text-ink-primary sm:text-xl">
                        {currentSlide.caption}
                      </p>

                      <a
                        href={telegramVideoInquiryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-plumage-coral px-6 py-3 text-xs sm:text-sm font-semibold text-ink-primary shadow-coral-glow transition-colors hover:bg-plumage-coral-hover"
                      >
                        <TelegramIcon className="h-4 w-4" />
                        <span>{tDetail("requestLiveVideoCta")}</span>
                      </a>
                    </div>

                    {/* Техническая подсказка владельцу сайта */}
                    <div className="glass-deep rounded-2xl p-3.5 text-xs">
                      <p className="text-ink-secondary">
                        <span className="font-mono uppercase tracking-wider text-ink-muted">
                          {tPlaceholders("recommendedFormat")}:{" "}
                        </span>
                        <span className="text-ink-primary">
                          {currentSlide.formatHint}
                        </span>
                      </p>
                      <p className="mt-1 truncate font-mono text-[11px] text-plumage-botanical">
                        /public{currentSlide.src}
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Плавающий счетчик кадров и кнопки переключения */}
        {slides.length > 1 ? (
          <>
            <div className="pointer-events-none absolute left-4 top-4 z-30">
              <span className="glass-deep inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] text-ink-primary">
                0{activeIndex + 1} / 0{slides.length}
              </span>
            </div>

            <div className="absolute bottom-4 right-4 z-30 flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label={tDetail("prevSlide")}
                className="glass-deep inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-primary transition-colors hover:border-plumage-botanical/50 hover:text-plumage-botanical"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={tDetail("nextSlide")}
                className="glass-deep inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-primary transition-colors hover:border-plumage-botanical/50 hover:text-plumage-botanical"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </>
        ) : null}
      </div>

      {/* Полоса миниатюр: Фото + вкладка Видео */}
      <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-5">
        {slides.map((slide, idx) => {
          const isCurrent = idx === activeIndex;

          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-current={isCurrent ? "true" : undefined}
              className={cn(
                "group relative overflow-hidden rounded-2xl border text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plumage-botanical",
                isCurrent
                  ? "border-plumage-botanical ring-1 ring-plumage-botanical/60 opacity-100"
                  : "border-subtle opacity-65 hover:opacity-100 hover:border-strong"
              )}
            >
              {slide.kind === "photo" ? (
                <div className="relative">
                  <MediaFrame
                    src={slide.src}
                    alt={slide.alt}
                    aspectRatio="1:1"
                    accent={accent}
                    priority
                    compactPlaceholder
                    className="rounded-none border-0"
                  />
                  <span className="pointer-events-none absolute bottom-1.5 left-1.5 z-30 rounded-full bg-[#06110D]/80 px-2 py-0.5 font-mono text-[9px] uppercase text-ink-secondary">
                    {tDetail("galleryPhotosLabel")} 0{idx + 1}
                  </span>
                </div>
              ) : (
                <div className="flex aspect-square w-full flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-[#17382A] to-[#081510] p-2 text-center">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-plumage-coral/20 text-plumage-coral">
                    <Play className="h-3.5 w-3.5 translate-x-0.5 fill-current" />
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-primary">
                    {tDetail("galleryVideoTab")}
                  </span>
                  <span className="font-mono text-[9px] text-ink-muted">
                    {slide.duration}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
