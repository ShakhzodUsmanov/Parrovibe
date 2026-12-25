"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { HOUSE_FEED_PRODUCTS } from "@/data/feed";
import { IMAGE_BLUR_MANIFEST } from "@/data/image-manifest.generated";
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
const HERO_BLUR_DATA_URL = IMAGE_BLUR_MANIFEST[HERO_CAIQUE_IMAGE];
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Главный первый экран ParroVibe:
 * - Единый экземпляр `<Image preload placeholder="blur" />` обслуживает и мобильную карточку, и полноэкранную сцену на десктопе —
 *   ноль двойных сетевых запросов и мгновенное превью `blurDataURL` в первом же HTML-пакете.
 */
export function HeroSection() {
  const locale = useLocale() as AppLocale;
  const tHero = useTranslations("home.hero");
  const prefersReducedMotion = useReducedMotion();

  const generalTelegramHref = buildTelegramLink(
    getGeneralTelegramMessage(locale)
  );

  const toComparableUzs = (price: number, currency: "UZS" | "USD") =>
    currency === "USD" ? price * 12800 : price;
  const minParrotListing = PARROT_LISTINGS.reduce((minItem, item) =>
    toComparableUzs(item.price, item.currency) <
    toComparableUzs(minItem.price, minItem.currency)
      ? item
      : minItem
  );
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
            duration: 0.32,
            delay: delaySeconds,
            ease: EASE_OUT,
          },
        };

  return (
    <section className="relative isolate flex min-h-dvh flex-col justify-between overflow-hidden bg-[#06110D] pb-8 pt-24 sm:pb-10 sm:pt-28 lg:pb-12 lg:pt-28">
      {/* ====================================================================
          ОСНОВНОЙ ТЕКСТОВЫЙ БЛОК + ЕДИНЫЙ ОПТИМИЗИРОВАННЫЙ КАДР С КАИКАМИ
         ==================================================================== */}
      <div className="mx-auto my-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="relative z-10 max-w-[35rem] space-y-6 py-4 md:py-12">
          <motion.p
            {...enterProps(0)}
            className="text-sm font-normal text-[#9EB0A6]"
          >
            {tHero("contextLine")}
          </motion.p>

          <motion.h1
            {...enterProps(0.04)}
            className="font-display text-[2.25rem] font-medium leading-[1.06] tracking-[-0.025em] text-[#F4F7F5] sm:text-[3rem] lg:text-[3.5rem]"
          >
            {tHero("headline")}
          </motion.h1>

          <motion.p
            {...enterProps(0.08)}
            className="max-w-[33rem] text-base font-normal leading-[1.6] text-[#9EB0A6] sm:text-[18px] sm:leading-[1.6]"
          >
            {tHero("subheadline")}
          </motion.p>

          <motion.div
            {...enterProps(0.12)}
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

        {/* Единый `<Image>` без дублирования загрузки: карточка в потоке на <md, полноэкранный фон на md+ */}
        <div className="relative mt-4 aspect-[5/4] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A1611] sm:aspect-[16/10] md:pointer-events-none md:absolute md:inset-x-0 md:top-0 md:bottom-10 md:z-0 md:mt-0 md:aspect-auto md:rounded-none md:border-0 md:bg-transparent lg:bottom-14">
          <Image
            src={HERO_CAIQUE_IMAGE}
            alt={tHero("imageAlt")}
            fill
            preload
            quality={82}
            sizes="100vw"
            placeholder={HERO_BLUR_DATA_URL ? "blur" : "empty"}
            blurDataURL={HERO_BLUR_DATA_URL}
            className="object-cover object-[96%_48%] sm:object-[88%_46%] md:object-[76%_42%] lg:object-[70%_44%]"
          />

          {/* Мобильная нижняя растушевка (< md) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#06110D]/85 to-transparent md:hidden"
          />

          {/* Десктопные градиенты плавного сведения краев снимка в #06110D (md+) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,#06110D_0%,rgba(6,17,13,0.88)_34%,rgba(6,17,13,0.2)_52%,transparent_66%)]"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#06110D]/72 to-transparent"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06110D] via-[#06110D]/68 to-transparent"
          />
        </div>
      </div>

      {/* ====================================================================
          НИЖНЯЯ ВИТРИННАЯ ПАНЕЛЬ (РЕАЛЬНЫЕ ДАННЫЕ ПИТОМНИКА, ВЛОЖЕННЫЙ РАДИУС 16 -> 8)
         ==================================================================== */}
      <motion.div
        {...enterProps(0.16)}
        className="relative z-10 mx-auto mt-6 w-full max-w-7xl px-6 sm:px-8 lg:mt-8 lg:px-12"
      >
        <div className="grid grid-cols-1 gap-2 rounded-2xl border border-white/[0.08] bg-[#0A1611]/90 p-2 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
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
                  price: formatPrice(
                    minParrotListing.price,
                    minParrotListing.currency,
                    locale
                  ),
                })}
              </span>
            </div>
          </Link>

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
