"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MediaFrame, type MediaAccent } from "@/components/ui/MediaFrame";
import { RevealText } from "@/components/ui/RevealText";
import { SPECIES_GUIDES, type RatingScale } from "@/data/species-guide";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface SpeciesVisualTheme {
  mediaAccent: MediaAccent;
  cardHoverBorder: string;
  eyebrowColor: string;
  barActiveClass: string;
  glowStyle: string;
}

const DEFAULT_SPECIES_THEME: SpeciesVisualTheme = {
  mediaAccent: "botanical",
  cardHoverBorder: "hover:border-plumage-botanical/50",
  eyebrowColor: "text-plumage-botanical",
  barActiveClass: "bg-plumage-botanical",
  glowStyle:
    "radial-gradient(circle at 85% 0%, rgba(74, 222, 128, 0.16) 0%, rgba(16, 38, 29, 0) 62%)",
};

const SPECIES_THEMES: Record<string, SpeciesVisualTheme> = {
  // Жако — пепельное перо и фирменный алый хвост
  jaco: {
    mediaAccent: "coral",
    cardHoverBorder: "hover:border-plumage-coral/50",
    eyebrowColor: "text-plumage-coral",
    barActiveClass: "bg-plumage-coral",
    glowStyle:
      "radial-gradient(circle at 85% 0%, rgba(255, 77, 46, 0.16) 0%, rgba(16, 38, 29, 0) 62%)",
  },
  // Ара — тропическая бирюза крыла и коралл
  ara: {
    mediaAccent: "turquoise",
    cardHoverBorder: "hover:border-plumage-turquoise/50",
    eyebrowColor: "text-plumage-turquoise",
    barActiveClass: "bg-gradient-to-r from-plumage-coral to-plumage-turquoise",
    glowStyle:
      "radial-gradient(circle at 85% 0%, rgba(0, 194, 255, 0.18) 0%, rgba(16, 38, 29, 0) 62%)",
  },
  // Какаду — мягкий кремово-лаймовый хохолок
  cockatoo: {
    mediaAccent: "botanical",
    cardHoverBorder: "hover:border-plumage-lime/55",
    eyebrowColor: "text-[#D9F99D]",
    barActiveClass: "bg-[#A3E635]",
    glowStyle:
      "radial-gradient(circle at 85% 0%, rgba(163, 230, 53, 0.16) 0%, rgba(16, 38, 29, 0) 62%)",
  },
  // Каик — теплый абрикосовый капюшон и изумрудное крыло Амазонии
  caique: {
    mediaAccent: "coral",
    cardHoverBorder: "hover:border-[#FF8A5B]/55",
    eyebrowColor: "text-[#FF8A5B]",
    barActiveClass: "bg-[#FF6B35]",
    glowStyle:
      "radial-gradient(circle at 85% 0%, rgba(255, 107, 53, 0.16) 0%, rgba(16, 38, 29, 0) 62%)",
  },
};

function RatingSegments({
  value,
  activeClass,
}: {
  value: RatingScale;
  activeClass: string;
}) {
  return (
    <div className="flex items-center gap-1" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((step) => (
        <span
          key={step}
          className={cn(
            "h-1.5 w-4 rounded-full transition-colors",
            step <= value ? activeClass : "bg-white/10"
          )}
        />
      ))}
    </div>
  );
}

/**
 * SECTION 05 / 06 — PARROT ENCYCLOPEDIA TEASER (Жако • Ара • Какаду)
 * 3 крупные атмосферные карточки-порталы с индивидуальным цветовым кодом каждого вида,
 * ключевыми метриками (продолжительность жизни, интеллект/речь, голос) и переходом в `/guide/[species]`.
 */
export function EncyclopediaTeaserSection() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("home.guide");
  const tMetrics = useTranslations("metrics");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative border-t border-subtle py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 xl:px-14">
        {/* Шапка секции */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-plumage-botanical">
                {t("index")}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-8 bg-plumage-botanical/40"
              />
              <span className="editorial-eyebrow">{t("eyebrow")}</span>
            </div>

            <RevealText
              as="h2"
              text={t("title")}
              mode="words"
              className="editorial-h2 text-ink-primary"
            />

            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {t("subtitle")}
            </p>
          </div>

          <div className="shrink-0">
            <MagneticButton variant="glass" size="md" href="/guide">
              <span>{t("allGuidesCta")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        {/* 4 карточки-портала видов (Жако • Ара • Какаду • Каик) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SPECIES_GUIDES.map((guide, idx) => {
            const theme =
              SPECIES_THEMES[guide.species] ?? DEFAULT_SPECIES_THEME;

            return (
              <motion.div
                key={guide.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={`/guide/${guide.slug}`}
                  className={cn(
                    "group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-subtle bg-jungle-card/90 p-6 shadow-bento transition-all duration-500 ease-editorial hover:-translate-y-1.5",
                    theme.cardHoverBorder
                  )}
                >
                  {/* Видовое радиальное свечение оперения */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-85 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: theme.glowStyle }}
                  />

                  <div className="relative z-10 space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "font-mono text-xs font-semibold uppercase tracking-wider",
                          theme.eyebrowColor
                        )}
                      >
                        0{idx + 1} • {guide.latinName}
                      </span>

                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-subtle bg-jungle-canvas/60 text-ink-primary transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <MediaFrame
                      src={guide.heroImage.src}
                      alt={guide.heroImage.alt[locale]}
                      aspectRatio="16:9"
                      sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 560px"
                      formatHint={guide.heroImage.formatHint}
                      accent={theme.mediaAccent}
                      compactPlaceholder
                      className="rounded-2xl"
                    />

                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-ink-primary sm:text-2xl">
                        {guide.name[locale]}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-secondary">
                        {guide.tagline[locale]}
                      </p>
                    </div>
                  </div>

                  {/* Метрики вида */}
                  <div className="relative z-10 mt-6 space-y-3 border-t border-subtle pt-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-ink-muted">
                        {tMetrics("lifespan")}
                      </span>
                      <span className="font-mono font-semibold text-ink-primary">
                        {guide.lifespan[locale]}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-ink-muted">
                        {t("intelligenceLabel")}
                      </span>
                      <RatingSegments
                        value={guide.talkingAbility}
                        activeClass={theme.barActiveClass}
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-ink-muted">{t("voiceLabel")}</span>
                      <RatingSegments
                        value={guide.noiseLevel}
                        activeClass={theme.barActiveClass}
                      />
                    </div>

                    <div className="pt-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider",
                          theme.eyebrowColor
                        )}
                      >
                        <span>{t("portalCta")}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
