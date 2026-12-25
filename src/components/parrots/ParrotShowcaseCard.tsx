"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { MediaFrame, type MediaAccent } from "@/components/ui/MediaFrame";
import { buildParrotInquiryLink, type ParrotListing } from "@/data/parrots";
import type { AppLocale, ParrotSpeciesId } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { cn, formatPrice } from "@/lib/utils";

interface ParrotShowcaseCardProps {
  parrot: ParrotListing;
  index?: number;
  className?: string;
}

const SPECIES_ACCENT_MAP: Record<ParrotSpeciesId, MediaAccent> = {
  jaco: "coral",
  ara: "turquoise",
  cockatoo: "botanical",
  caique: "coral",
  lori: "coral",
};

const SPECIES_BADGE_STYLES: Record<ParrotSpeciesId, string> = {
  jaco: "border-plumage-coral/40 text-plumage-coral bg-[#06110D]/80",
  ara: "border-plumage-turquoise/40 text-plumage-turquoise bg-[#06110D]/80",
  cockatoo:
    "border-plumage-botanical/40 text-plumage-botanical bg-[#06110D]/80",
  caique: "border-[#FF6B35]/45 text-[#FF8A5B] bg-[#06110D]/80",
  lori: "border-plumage-coral/45 text-plumage-coral bg-[#06110D]/80",
};

/**
 * Премиальная витринная карточка попугая в продаже:
 * - Вертикальный портрет `4:5` (`<MediaFrame>`) с видовыми и статусными бейджами.
 * - Всегда открытая крупная моноширинная стоимость.
 * - Плавный 2D-подъем при наведении + переход в карточку `/parrots/[slug]`
 *   и мгновенный запрос конкретной птицы (с номером кольца) в Telegram.
 */
export function ParrotShowcaseCard({
  parrot,
  index = 0,
  className,
}: ParrotShowcaseCardProps) {
  const locale = useLocale() as AppLocale;
  const tSpecies = useTranslations("species");
  const tStatus = useTranslations("status");
  const tGender = useTranslations("gender");
  const tCta = useTranslations("cta");
  const tHomeParrots = useTranslations("home.parrots");
  const prefersReducedMotion = useReducedMotion();

  const cover = parrot.gallery[0];
  const telegramHref = buildParrotInquiryLink(parrot, locale);
  const isAvailable = parrot.status === "available";

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.08, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group/card bento-surface flex flex-col justify-between rounded-3xl p-3.5 transition-transform duration-500 ease-editorial hover:-translate-y-1.5",
        className
      )}
    >
      <div>
        {/* Ссылка-портрет 4:5 с плавающими бейджами вида и статуса */}
        <div className="relative">
          <Link
            href={`/parrots/${parrot.slug}`}
            aria-label={parrot.name[locale]}
            className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plumage-botanical"
          >
            <MediaFrame
              src={cover.src}
              alt={cover.alt[locale]}
              aspectRatio="4:5"
              formatHint={cover.formatHint}
              accent={SPECIES_ACCENT_MAP[parrot.species]}
              compactPlaceholder
              className="rounded-2xl"
            />
          </Link>

          {/* Верхние плавающие теги поверх портрета */}
          <div className="pointer-events-none absolute inset-x-3 top-3 z-30 flex flex-wrap items-center justify-between gap-2">
            <span
              className={cn(
                "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md",
                SPECIES_BADGE_STYLES[parrot.species]
              )}
            >
              {tSpecies(parrot.species)}
            </span>

            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider backdrop-blur-md",
                isAvailable
                  ? "border-plumage-botanical/35 bg-[#06110D]/82 text-plumage-botanical"
                  : "border-plumage-coral/35 bg-[#06110D]/82 text-plumage-coral"
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  isAvailable
                    ? "bg-plumage-botanical shadow-[0_0_8px_#4ADE80]"
                    : "bg-plumage-coral"
                )}
              />
              <span>{tStatus(parrot.status)}</span>
            </span>
          </div>
        </div>

        {/* Информационный блок карточки */}
        <div className="px-2 pt-5">
          {/* Мета-строка: Возраст • Пол • Номер кольца */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-ink-muted">
            <span className="text-ink-secondary">{parrot.age[locale]}</span>
            <span aria-hidden="true">•</span>
            <span>{tGender(parrot.gender)}</span>
            {parrot.handFed ? (
              <>
                <span aria-hidden="true">•</span>
                <span className="text-plumage-botanical">
                  {tStatus("handFed")}
                </span>
              </>
            ) : null}
          </div>

          <Link
            href={`/parrots/${parrot.slug}`}
            className="mt-2 block focus-visible:outline-none"
          >
            <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-ink-primary transition-colors duration-300 group-hover/card:text-plumage-botanical">
              {parrot.name[locale]}
            </h3>
          </Link>

          <p className="mt-2 line-clamp-2 text-xs sm:text-sm leading-relaxed text-ink-secondary">
            {parrot.shortDescription[locale]}
          </p>
        </div>
      </div>

      {/* Нижняя зона: Открытая стоимость + Кнопки Подробнее и Telegram */}
      <div className="mt-5 space-y-3.5 border-t border-subtle px-2 pb-1.5 pt-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="editorial-price text-lg sm:text-xl text-ink-primary">
            {formatPrice(parrot.price, parrot.currency, locale)}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            {parrot.ringNumber}
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2">
          <Link
            href={`/parrots/${parrot.slug}`}
            className="col-span-7 inline-flex items-center justify-center gap-1.5 rounded-full border border-strong bg-jungle-surface px-3.5 py-2.5 text-xs font-medium text-ink-primary transition-all duration-300 ease-editorial hover:border-plumage-botanical/60 hover:bg-jungle-hover"
          >
            <span className="truncate">{tCta("viewDetails")}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
          </Link>

          <a
            href={telegramHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${tCta("inquireParrot")}: ${parrot.name[locale]}`}
            className="col-span-5 inline-flex items-center justify-center gap-1.5 rounded-full bg-plumage-coral px-3 py-2.5 text-xs font-semibold text-ink-primary transition-colors duration-300 hover:bg-plumage-coral-hover"
          >
            <TelegramIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{tHomeParrots("quickTelegram")}</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
