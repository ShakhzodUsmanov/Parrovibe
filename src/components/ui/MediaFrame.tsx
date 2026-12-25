"use client";

import { Camera } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { IMAGE_BLUR_MANIFEST } from "@/data/image-manifest.generated";
import { cn } from "@/lib/utils";

export type MediaAspectRatio = "4:5" | "1:1" | "16:9" | "3:4" | "hero";
export type MediaAccent = "coral" | "botanical" | "turquoise";

interface MediaFrameProps {
  /** Путь к фото внутри `/public` (например, `/images/guides/ara-hero.jpg`) */
  src?: string;
  /** Альтернативный текст изображения (на текущей локали) */
  alt: string;
  /** Пропорции контейнера */
  aspectRatio?: MediaAspectRatio;
  /** Подсказка формата для владельца сайта, пока реальное фото еще не загружено */
  formatHint?: string;
  /** Цветовой акцент художественного Dark Jungle плейсхолдера */
  accent?: MediaAccent;
  /** Необязательный верхний бейдж поверх кадра */
  badge?: string;
  /** Приоритетный кадр первого экрана (`<Image preload />` без lazy-ожидания) */
  priority?: boolean;
  /** Адаптивный `sizes` для Next.js Image Optimization (AVIF / WebP нужной ширины) */
  sizes?: string;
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
 * Высокопроизводительный медиа-контейнер `<MediaFrame />`:
 * 1. Для реальных изображений из `/public/images/...` мгновенно рендерит Next.js `<Image>` (AVIF/WebP)
 *    с встроенным микро-превью `placeholder="blur"` прямо в SSR HTML — без ожидания JS-гидрации и без скачков `opacity-0`.
 * 2. Для еще не загруженных владельцем слотов показывает фирменный Dark Jungle SVG-плейсхолдер
 *    без отправки лишних 404-запросов по сети.
 */
export function MediaFrame({
  src,
  alt,
  aspectRatio = "4:5",
  formatHint = "4:5 портрет (1200×1500 px, JPG/WebP)",
  accent = "botanical",
  badge,
  priority = false,
  sizes,
  forcePlaceholder = false,
  compactPlaceholder = false,
  children,
  className,
  imageClassName,
}: MediaFrameProps) {
  const t = useTranslations("placeholders");
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const normalizedSrc = src?.trim() ?? "";
  const blurDataURL = normalizedSrc
    ? IMAGE_BLUR_MANIFEST[normalizedSrc]
    : undefined;
  const shouldRenderRealImage = Boolean(
    normalizedSrc && blurDataURL && !forcePlaceholder && failedSrc !== normalizedSrc
  );

  const resolvedSizes =
    sizes ??
    (priority
      ? "100vw"
      : "(max-width: 640px) 92vw, (max-width: 1024px) 48vw, 420px");

  const palette = ACCENT_PALETTES[accent];

  return (
    <div
      className={cn(
        "group relative isolate overflow-hidden rounded-3xl border border-subtle bg-jungle-card",
        ASPECT_CLASSES[aspectRatio],
        className
      )}
    >
      {shouldRenderRealImage ? (
        <Image
          src={normalizedSrc}
          alt={alt}
          fill
          preload={priority}
          quality={priority ? 82 : 75}
          sizes={resolvedSizes}
          placeholder="blur"
          blurDataURL={blurDataURL}
          onError={() => setFailedSrc(normalizedSrc)}
          className={cn(
            "object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.035]",
            imageClassName
          )}
        />
      ) : (
        /* Художественный Dark Jungle Placeholder-слой (виден только для еще не загруженных файлов) */
        <div
          className={cn(
            "absolute inset-0 flex flex-col justify-between bg-gradient-to-br p-5 transition-transform duration-500 ease-editorial group-hover:scale-[1.025] md:p-6",
            palette.glow
          )}
        >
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

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="glass-deep inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
              <Camera className={cn("h-3 w-3", palette.pillText)} />
              <span>{t("mediaPending")}</span>
            </span>
          </div>

          <div className="relative z-10 mt-auto space-y-2">
            <p className="line-clamp-2 font-display text-xs font-semibold leading-snug text-ink-primary/90 md:text-sm">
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
                {normalizedSrc ? (
                  <p className="mt-1 truncate font-mono text-[10px] text-plumage-botanical/90">
                    /public{normalizedSrc}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      )}

      {badge ? (
        <div className="pointer-events-none absolute right-4 top-4 z-20">
          <span className="glass-deep inline-flex items-center rounded-full px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-primary">
            {badge}
          </span>
        </div>
      ) : null}

      {children ? (
        <div className="relative z-20 h-full w-full">{children}</div>
      ) : null}
    </div>
  );
}
