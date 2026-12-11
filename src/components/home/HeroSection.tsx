"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { HOUSE_FEED_PRODUCTS } from "@/data/feed";
import { PARROT_LISTINGS } from "@/data/parrots";
import { STUDIO_SERVICES } from "@/data/services";
import {
  buildTelegramLink,
  getGeneralTelegramMessage,
} from "@/data/site.config";
import type { AppLocale } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { formatPrice } from "@/lib/utils";

const HERO_CAIQUE_IMAGE = "/images/hero/caiques-hero.jpg";
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Главный первый экран ParroVibe:
 * - Гостей встречает живая пара попугаев Каик (черноголовый и белобрюхий/рыжеголовый каик) на ветке.
 * - Вся яркость сосредоточена в самой сцене с птицами, интерфейс вокруг тихий и выверенный (сетка 4px, без свечений и блобов).
 * - На широких экранах — полноэкранная сцена с текстом на спокойном темном поле слева; на мобильных — последовательный порядок чтения без перекрытия птиц текстом.
 * - У нижнего края — живая витринная полоса с реальными направлениями и открытыми ценами питомника.
 */
export function HeroSection() {
  const locale = useLocale() as AppLocale;
  const tHero = useTranslations("home.hero");
  const prefersReducedMotion = useReducedMotion();

  const generalTelegramHref = buildTelegramLink(
    getGeneralTelegramMessage(locale)
  );

  const minParrotPrice = Math.min(...PARROT_LISTINGS.map((p) => p.price));
  const minServicePrice = Math.min(
    ...STUDIO_SERVICES.flatMap((s) => s.sizeTiers.map((tier) => tier.price))
  );
  const minFeedPrice = Math.min(...HOUSE_FEED_PRODUCTS.map((f) => f.price));

  const enterProps = (delaySeconds: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.38,
            delay: delaySeconds,
            ease: EASE_OUT,
          },
        };

  return (
    <section className="relative isolate flex min-h-dvh flex-col justify-between overflow-hidden bg-[#06110D] pb-8 pt-24 sm:pb-10 sm:pt-28 lg:pb-12 lg:pt-28">
      {/* ====================================================================
          ПОЛНОЭКРАННАЯ СЦЕНА НА DESKTOP / TABLET (md+): Пара Каиков справа
         ==================================================================== */}
      <div className="pointer-events-none absolute inset-x-0 top-0 bottom-10 z-0 hidden md:block lg:bottom-14">
        <Image
          src={HERO_CAIQUE_IMAGE}
          alt={tHero("imageAlt")}
          fill
          preload
          quality={90}
          sizes="100vw"
          className="object-cover object-[76%_42%] lg:object-[70%_44%]"
        />

        {/* Плавное сведение краев снимка в цвет фона страницы #06110D без затенения оперения каиков */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,#06110D_0%,rgba(6,17,13,0.88)_34%,rgba(6,17,13,0.2)_52%,transparent_66%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#06110D]/72 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06110D] via-[#06110D]/68 to-transparent"
        />
      </div>

      {/* ====================================================================
          ОСНОВНОЙ ТЕКСТОВЫЙ БЛОК НА СПОКОЙНОМ ПОЛЕ СЛЕВА
         ==================================================================== */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-[35rem] space-y-6 py-4 md:py-12">
          <motion.p
            {...enterProps(0)}
            className="text-sm font-normal text-[#9EB0A6]"
          >
            {tHero("contextLine")}
          </motion.p>

          <motion.h1
            {...enterProps(0.05)}
            className="font-display text-[2.25rem] font-medium leading-[1.06] tracking-[-0.025em] text-[#F4F7F5] sm:text-[3rem] lg:text-[3.5rem]"
          >
            {tHero("headline")}
          </motion.h1>

          <motion.p
            {...enterProps(0.1)}
            className="max-w-[33rem] text-base font-normal leading-[1.6] text-[#9EB0A6] sm:text-[18px] sm:leading-[1.6]"
          >
            {tHero("subheadline")}
          </motion.p>

          {/* Ровно 1 главное и 1 вторичное действие, высота 48px (`h-12`), без лишних бейджей под ними */}
          <motion.div
            {...enterProps(0.15)}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <Link
              href="/parrots"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#F4F7F5] px-6 text-sm font-medium text-[#06110D] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] transition-[background-color,transform] duration-150 hover:bg-[#E2EAE5] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              <span>{tHero("primaryCta")}</span>
              <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
            </Link>

            <a
              href={generalTelegramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#0D1B15]/88 px-5 text-sm font-medium text-[#F4F7F5] backdrop-blur-sm transition-[background-color,border-color,transform] duration-150 hover:border-white/[0.2] hover:bg-[#14271F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <TelegramIcon className="h-4 w-4 shrink-0 text-[#9EB0A6]" />
              <span>{tHero("secondaryCta")}</span>
            </a>
          </motion.div>
        </div>

        {/* МОБИЛЬНАЯ ВЕРСИЯ ВИЗУАЛА (< md): идет сразу после кнопок, оба каика крупно в центре кадра без перекрытия текстом */}
        <motion.div
          {...enterProps(0.18)}
          className="relative mt-4 aspect-[5/4] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A1611] sm:aspect-[16/10] md:hidden"
        >
          <Image
            src={HERO_CAIQUE_IMAGE}
            alt={tHero("imageAlt")}
            fill
            loading="eager"
            quality={90}
            sizes="(max-width: 767px) 100vw, 1px"
            className="object-cover object-[96%_48%] sm:object-[88%_46%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#06110D]/85 to-transparent"
          />
        </motion.div>
      </div>

      {/* ====================================================================
          НИЖНЯЯ ВИТРИННАЯ ПАНЕЛЬ (РЕАЛЬНЫЕ ДАННЫЕ ПИТОМНИКА, ВЛОЖЕННЫЙ РАДИУС 16 -> 8)
         ==================================================================== */}
      <motion.div
        {...enterProps(0.2)}
        className="relative z-10 mx-auto mt-6 w-full max-w-7xl px-6 sm:px-8 lg:mt-8 lg:px-12"
      >
        <div className="grid grid-cols-1 gap-2 rounded-2xl border border-white/[0.08] bg-[#0A1611]/90 p-2 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. Прямая карточка приветствующих Каиков на фото → переход в Энциклопедию Каиков */}
          <Link
            href="/guide/caique"
            className="group flex flex-col justify-between rounded-lg bg-[#10211A] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-150 hover:bg-[#152A21]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs text-[#9EB0A6]">
                <span className="h-2 w-2 rounded-full bg-[#FF6B35]" />
                <span>{tHero("caiqueLabel")}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 stroke-[1.5] text-[#5E7569] transition-colors group-hover:text-[#F4F7F5]" />
            </div>
            <div className="mt-3">
              <p className="text-sm font-medium text-[#F4F7F5]">
                {tHero("caiqueTitle")}
              </p>
              <p className="mt-0.5 text-xs text-[#9EB0A6]">
                {tHero("caiqueAction")}
              </p>
            </div>
          </Link>

          {/* 2. Попугаи в продаже */}
          <Link
            href="/parrots"
            className="group flex flex-col justify-between rounded-lg p-4 transition-colors duration-150 hover:bg-white/[0.04]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-[#9EB0A6]">
                {tHero("stripParrotsLabel")}
              </span>
              <ArrowUpRight className="h-4 w-4 stroke-[1.5] text-[#5E7569] transition-colors group-hover:text-[#F4F7F5]" />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-2">
              <p className="text-sm font-medium text-[#F4F7F5]">
                {tHero("stripParrotsValue", { count: PARROT_LISTINGS.length })}
              </p>
              <span className="font-mono text-xs text-[#9EB0A6] tabular-nums">
                {tHero("fromPrice", {
                  price: formatPrice(minParrotPrice, "UZS", locale),
                })}
              </span>
            </div>
          </Link>

          {/* 3. Спа-груминг и передержка */}
          <Link
            href="/services"
            className="group flex flex-col justify-between rounded-lg p-4 transition-colors duration-150 hover:bg-white/[0.04]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-[#9EB0A6]">
                {tHero("stripStudioLabel")}
              </span>
              <ArrowUpRight className="h-4 w-4 stroke-[1.5] text-[#5E7569] transition-colors group-hover:text-[#F4F7F5]" />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-2">
              <p className="text-sm font-medium text-[#F4F7F5]">
                {tHero("stripStudioValue")}
              </p>
              <span className="font-mono text-xs text-[#9EB0A6] tabular-nums">
                {tHero("fromPrice", {
                  price: formatPrice(minServicePrice, "UZS", locale),
                })}
              </span>
            </div>
          </Link>

          {/* 4. Собственный корм ParroVibe */}
          <Link
            href="/services#house-feed"
            className="group flex flex-col justify-between rounded-lg p-4 transition-colors duration-150 hover:bg-white/[0.04]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-[#9EB0A6]">
                {tHero("stripFeedLabel")}
              </span>
              <ArrowUpRight className="h-4 w-4 stroke-[1.5] text-[#5E7569] transition-colors group-hover:text-[#F4F7F5]" />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-2">
              <p className="text-sm font-medium text-[#F4F7F5]">
                {tHero("stripFeedValue", { count: HOUSE_FEED_PRODUCTS.length })}
              </p>
              <span className="font-mono text-xs text-[#9EB0A6] tabular-nums">
                {tHero("fromPrice", {
                  price: formatPrice(minFeedPrice, "UZS", locale),
                })}
              </span>
            </div>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
