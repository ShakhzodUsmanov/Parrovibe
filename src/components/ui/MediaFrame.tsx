"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Camera } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type MediaAspectRatio = "4:5" | "1:1" | "16:9" | "3:4" | "hero";
export type MediaAccent = "coral" | "botanical" | "turquoise";

interface MediaFrameProps {
  /** Путь к фото внутри `/public` (например, `/images/parrots/jaco-richi-1.jpg`) */
  src?: string;
  /** Альтернативный текст изображения (уже переведенный на текущую локаль) */
  alt: string;
  /** Пропорции контейнера */
  aspectRatio?: MediaAspectRatio;
  /** Подсказка формата для владельца сайта, пока реальное фото еще не загружено */
  formatHint?: string;
  /** Цветовой акцент художественного Dark Jungle плейсхолдера */
  accent?: MediaAccent;
  /** Необязательный верхний бейдж поверх кадра */
  badge?: string;
  /** Приоритетный кадр первого экрана (без задержки скролл-шторки) */
  priority?: boolean;
  /** Принудительно показывать дизайн-плейсхолдер (режим демо) */
  forcePlaceholder?: boolean;
  /** Скрыть техническую подпись пути файла на компактных миниатюрах */
  compactPlaceholder?: boolean;
  /** Дополнительный контент поверх изображения */
  children?: ReactNode;
  className?: string;
  imageClassName?: string;
}

const ASPECT_CLASSES: Record<MediaAspectRatio, string> = {
  "4:5": "aspect-[4/5]",
  "1:1": "aspect-square",
  "16:9": "aspect-video",
  "3:4": "aspect-[3/4]",
  hero: "aspect-[4/5] md:aspect-[5/6]",
};

const ACCENT_PALETTES: Record<
  MediaAccent,
  { glow: string; primaryHex: string; secondaryHex: string; pillText: string }
> = {
  coral: {
    glow: "from-[#FF4D2E]/24 via-[#10261D]/45 to-[#06110D]",
    primaryHex: "#FF4D2E",
    secondaryHex: "#4ADE80",
    pillText: "text-plumage-coral",
  },
  botanical: {
    glow: "from-[#4ADE80]/22 via-[#10261D]/45 to-[#06110D]",
    primaryHex: "#4ADE80",
    secondaryHex: "#00C2FF",
    pillText: "text-plumage-botanical",
  },
  turquoise: {
    glow: "from-[#00C2FF]/22 via-[#10261D]/45 to-[#06110D]",
    primaryHex: "#00C2FF",
    secondaryHex: "#4ADE80",
    pillText: "text-plumage-turquoise",
  },
};

/**
 * Умный медиа-контейнер `<MediaFrame />`:
 * 1. Раскрывается кинематографичной 2D `clip-path` шторкой при скролле.
 * 2. Выполняет плавный GPU-зум при наведении курсора.
 * 3. Если реальный файл в `/public/images/...` еще не загружен, отображает художественный
 *    Dark Jungle SVG-плейсхолдер с точным форматом и путем файла для владельца сайта.
 *    Как только владелец кладет фото по указанному пути — оно автоматически проявляется без правок кода.
 */
export function MediaFrame({
  src,
  alt,
  aspectRatio = "4:5",
  formatHint = "4:5 портрет (1200×1500 px, JPG/WebP)",
  accent = "botanical",
  badge,
  priority = false,
  forcePlaceholder = false,
  compactPlaceholder = false,
  children,
  className,
  imageClassName,
}: MediaFrameProps) {
  const t = useTranslations("placeholders");
  const prefersReducedMotion = useReducedMotion();
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const hasValidSrc = Boolean(src && src.trim().length > 0 && !forcePlaceholder);
  const isLoaded = Boolean(hasValidSrc && src && loadedSrc === src);
  const isFailed = Boolean(src && failedSrc === src);

  // Обработка изображений, которые уже оказались в кеше браузера до гидрации React
  useEffect(() => {
    const imgElement = imgRef.current;
    if (!imgElement || !src || forcePlaceholder) {
      return;
    }

    if (imgElement.complete) {
      if (imgElement.naturalWidth > 0) {
        setLoadedSrc(src);
      } else {
        setFailedSrc(src);
      }
    }
  }, [src, forcePlaceholder]);

  const palette = ACCENT_PALETTES[accent];
  const disableClipReveal = Boolean(prefersReducedMotion || priority);

  return (
    <motion.div
      initial={
        disableClipReveal
          ? { opacity: 1 }
          : {
              opacity: 0.72,
              clipPath: "inset(9% 3% 9% 3% round 1.5rem)",
            }
      }
      whileInView={
        disableClipReveal
          ? { opacity: 1 }
          : {
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0% round 1.5rem)",
            }
      }
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group relative isolate overflow-hidden rounded-3xl border border-subtle bg-jungle-card",
        ASPECT_CLASSES[aspectRatio],
        className
      )}
    >
      {/* Художественный Dark Jungle Placeholder-слой (виден, пока реальный файл фото не загружен) */}
      {!isLoaded ? (
        <div
          className={cn(
            "absolute inset-0 flex flex-col justify-between bg-gradient-to-br p-5 md:p-6 transition-transform duration-700 ease-editorial group-hover:scale-[1.03]",
            palette.glow
          )}
        >
          {/* Абстрактная 2D-композиция тропических листьев и контуров пера */}
          <svg
            viewBox="0 0 400 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-75"
          >
            <circle
              cx="290"
              cy="130"
              r="115"
              fill={palette.primaryHex}
              fillOpacity="0.12"
            />
            <circle
              cx="110"
              cy="370"
              r="140"
              fill={palette.secondaryHex}
              fillOpacity="0.09"
            />
            {/* Силуэт листа монстеры и дуги оперения */}
            <path
              d="M52 442C72 318 158 214 298 152C264 270 194 374 52 442Z"
              stroke={palette.secondaryHex}
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />
            <path
              d="M92 418C144 334 206 258 286 176"
              stroke={palette.secondaryHex}
              strokeOpacity="0.22"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
            <path
              d="M155 128C226 128 284 186 284 257C284 304 257 345 217 366C228 320 207 265 155 242V128Z"
              fill={palette.primaryHex}
              fillOpacity="0.16"
              stroke={palette.primaryHex}
              strokeOpacity="0.42"
              strokeWidth="1.4"
            />
            <circle
              cx="224"
              cy="182"
              r="6"
              fill={palette.primaryHex}
              fillOpacity="0.85"
            />
          </svg>

          {/* Видоискатель журнальной верстки по углам */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-4 h-3.5 w-3.5 border-l border-t border-strong"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-4 h-3.5 w-3.5 border-r border-t border-strong"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 h-3.5 w-3.5 border-b border-l border-strong"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 h-3.5 w-3.5 border-b border-r border-strong"
          />

          {/* Верхний статус слота */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="glass-deep inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
              <Camera className={cn("h-3 w-3", palette.pillText)} />
              <span>{t("mediaPending")}</span>
            </span>
          </div>

          {/* Подпись формата и целевого файла для владельца */}
          <div className="relative z-10 mt-auto space-y-2">
            <p className="line-clamp-2 font-display text-xs md:text-sm font-semibold leading-snug text-ink-primary/90">
              {alt}
            </p>
            {!compactPlaceholder ? (
              <div className="glass-deep rounded-2xl p-3 text-[11px] leading-relaxed">
                <p className="text-ink-secondary">
                  <span className="font-mono uppercase tracking-wider text-ink-muted">
                    {t("recommendedFormat")}:{" "}
                  </span>
                  <span className="text-ink-primary">{formatHint}</span>
                </p>
                {src ? (
                  <p className="mt-1 truncate font-mono text-[10px] text-plumage-botanical/90">
                    /public{src}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Реальное фото (проявляется автоматически, когда файл загружен в /public/images/...) */}
      {hasValidSrc && !isFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => {
            if (src) {
              setLoadedSrc(src);
            }
          }}
          onError={() => {
            if (src) {
              setFailedSrc(src);
            }
          }}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-editorial group-hover:scale-[1.045]",
            isLoaded ? "opacity-100" : "opacity-0 pointer-events-none",
            imageClassName
          )}
        />
      ) : null}

      {/* Опциональный верхний правый бейдж */}
      {badge ? (
        <div className="pointer-events-none absolute right-4 top-4 z-20">
          <span className="glass-deep inline-flex items-center rounded-full px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-primary">
            {badge}
          </span>
        </div>
      ) : null}

      {/* Пользовательский оверлей поверх кадра */}
      {children ? <div className="relative z-20 h-full w-full">{children}</div> : null}
    </motion.div>
  );
}
