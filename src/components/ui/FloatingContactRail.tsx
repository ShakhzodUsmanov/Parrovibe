"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { InstagramIcon, TelegramIcon } from "@/components/icons/SocialIcons";
import {
  buildTelegramLink,
  getGeneralTelegramMessage,
  SITE_CONFIG,
} from "@/data/site.config";
import type { AppLocale } from "@/data/types";

/**
 * Боковое журнальное обрамление (Framing Elements) и быстрая связь без навязчивых попапов:
 * - На Desktop слева: вертикальная панель соцсетей (Telegram, Instagram, Телефон) и метка Ташкента.
 * - На Desktop справа: тонкий GPU-индикатор прогресса чтения/скролла страницы.
 * - На Мобильных: аккуратная компактная капсула Telegram + Звонок в правом нижнем углу.
 */
export function FloatingContactRail() {
  const locale = useLocale() as AppLocale;
  const tCta = useTranslations("cta");
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const telegramHref = buildTelegramLink(getGeneralTelegramMessage(locale));

  return (
    <>
      {/* Левый вертикальный бар соцсетей (только Desktop xl+) */}
      <aside
        aria-label="Social and direct contact links"
        className="hidden xl:flex fixed left-5 top-1/2 z-40 -translate-y-1/2 flex-col items-center gap-3.5"
      >
        <span
          className="mb-2 font-mono text-[10px] uppercase tracking-[0.26em] text-ink-muted"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          TAS • 41.31°N
        </span>

        <span aria-hidden="true" className="h-9 w-px bg-gradient-to-b from-transparent via-plumage-botanical/35 to-transparent" />

        <a
          href={telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={tCta("writeTelegram")}
          title={tCta("writeTelegram")}
          className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-plumage-coral/40 bg-jungle-card/85 text-plumage-coral backdrop-blur-md transition-all duration-300 ease-editorial hover:scale-110 hover:border-plumage-coral hover:bg-plumage-coral hover:text-ink-primary shadow-coral-glow"
        >
          <TelegramIcon className="h-4 w-4" />
          <span className="pointer-events-none absolute left-12 whitespace-nowrap rounded-full border border-subtle bg-jungle-surface/95 px-3 py-1 font-mono text-[11px] text-ink-primary opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
            {SITE_CONFIG.contacts.telegramHandle}
          </span>
        </a>

        <a
          href={SITE_CONFIG.contacts.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={tCta("openInstagram")}
          title={tCta("openInstagram")}
          className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-subtle bg-jungle-card/75 text-ink-secondary backdrop-blur-md transition-all duration-300 ease-editorial hover:scale-110 hover:border-strong hover:text-ink-primary"
        >
          <InstagramIcon className="h-4 w-4" />
          <span className="pointer-events-none absolute left-12 whitespace-nowrap rounded-full border border-subtle bg-jungle-surface/95 px-3 py-1 font-mono text-[11px] text-ink-primary opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
            {SITE_CONFIG.contacts.instagramHandle}
          </span>
        </a>

        <a
          href={SITE_CONFIG.contacts.phoneHref}
          aria-label={`${tCta("callNow")}: ${SITE_CONFIG.contacts.phoneDisplay}`}
          title={SITE_CONFIG.contacts.phoneDisplay}
          className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-subtle bg-jungle-card/75 text-ink-secondary backdrop-blur-md transition-all duration-300 ease-editorial hover:scale-110 hover:border-plumage-botanical/50 hover:text-plumage-botanical"
        >
          <Phone className="h-4 w-4" />
          <span className="pointer-events-none absolute left-12 whitespace-nowrap rounded-full border border-subtle bg-jungle-surface/95 px-3 py-1 font-mono text-[11px] text-ink-primary opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
            {SITE_CONFIG.contacts.phoneDisplay}
          </span>
        </a>

        <span aria-hidden="true" className="h-9 w-px bg-gradient-to-b from-plumage-botanical/25 to-transparent" />
      </aside>

      {/* Правый вертикальный индикатор скролла / прогресса витрины (только Desktop xl+) */}
      <aside
        aria-hidden="true"
        className="pointer-events-none hidden xl:flex fixed right-5 top-1/2 z-40 -translate-y-1/2 flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] tracking-[0.2em] text-ink-muted">
          01
        </span>
        <div className="relative h-28 w-[2px] overflow-hidden rounded-full bg-white/[0.08]">
          <motion.div
            style={{
              scaleY: prefersReducedMotion ? scrollYProgress : smoothProgress,
            }}
            className="h-full w-full origin-top rounded-full bg-gradient-to-b from-plumage-botanical via-plumage-turquoise to-plumage-coral"
          />
        </div>
        <span className="font-mono text-[10px] tracking-[0.2em] text-ink-muted">
          PV
        </span>
      </aside>

      {/* Компактная ненавязчивая капсула Telegram + Звонок на мобильных и планшетах */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 xl:hidden">
        <a
          href={SITE_CONFIG.contacts.phoneHref}
          aria-label={`${tCta("callNow")}: ${SITE_CONFIG.contacts.phoneDisplay}`}
          className="glass-deep flex h-11 w-11 items-center justify-center rounded-full border border-strong text-plumage-botanical shadow-lg active:scale-95 transition-transform"
        >
          <Phone className="h-4 w-4" />
        </a>

        <a
          href={telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={tCta("writeTelegram")}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-plumage-coral px-4 font-medium text-xs text-ink-primary shadow-coral-glow active:scale-95 transition-transform"
        >
          <TelegramIcon className="h-4 w-4 shrink-0" />
          <span>Telegram</span>
        </a>
      </div>
    </>
  );
}
