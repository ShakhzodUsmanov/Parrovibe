"use client";

import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { ParrotShowcaseCard } from "@/components/parrots/ParrotShowcaseCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";
import { PARROT_LISTINGS } from "@/data/parrots";

/**
 * SECTION 03 / 06 — FEATURED PARROTS FOR SALE
 * Журнальная витрина актуальных птиц из `src/data/parrots.ts` с легким ступенчатым ритмом карточек.
 */
export function FeaturedParrotsSection() {
  const t = useTranslations("home.parrots");
  const featuredParrots = PARROT_LISTINGS.slice(0, 4);

  return (
    <section className="relative border-t border-subtle py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 xl:px-14">
        {/* Заголовок секции и переход в полный каталог /parrots */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-plumage-coral">
                {t("index")}
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-plumage-coral/40" />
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
            <MagneticButton variant="botanical" size="md" href="/parrots">
              <span>{t("viewAll")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        {/* Асимметричная ступенчатая сетка карточек на широких экранах */}
        <div
          className={
            featuredParrots.length === 3
              ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              : "grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
          }
        >
          {featuredParrots.map((parrot, idx) => (
            <div
              key={parrot.id}
              className={idx % 2 === 1 ? "lg:mt-7 xl:mt-8" : undefined}
            >
              <ParrotShowcaseCard parrot={parrot} index={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
