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
 * Ненавязчивая боковая панель быстрой связи (без неонового свечения, радужных полос и hover-скачков):
 * - Desktop (`xl+`): тихие иконки слева и однотонный индикатор чтения справа.
 * - Mobile (`< xl`): компактная панель Telegram + Звонок в правом нижнем углу.
 */
export function FloatingContactRail() {
  const locale = useLocale() as AppLocale;
  const tCta = useTranslations("cta");
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const telegramHref = buildTelegramLink(getGeneralTelegramMessage(locale));

  return (
    <>
      {/* Левая боковая колонка иконок (Desktop xl+) */}
      <aside
        aria-label="Direct contact links"
        className="hidden xl:flex fixed left-5 top-1/2 z-40 -translate-y-1/2 flex-col items-center gap-2"
      >
        <a
          href={telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={tCta("writeTelegram")}
          title={SITE_CONFIG.contacts.telegramHandle}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0B1712]/90 text-ink-secondary backdrop-blur-sm transition-colors duration-150 hover:border-white/[0.18] hover:bg-[#13261E] hover:text-ink-primary"
        >
          <TelegramIcon className="h-4 w-4" />
        </a>

        <a
          href={SITE_CONFIG.contacts.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={tCta("openInstagram")}
          title={SITE_CONFIG.contacts.instagramHandle}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0B1712]/90 text-ink-secondary backdrop-blur-sm transition-colors duration-150 hover:border-white/[0.18] hover:bg-[#13261E] hover:text-ink-primary"
        >
          <InstagramIcon className="h-4 w-4 stroke-[1.5]" />
        </a>

        <a
          href={SITE_CONFIG.contacts.phoneHref}
          aria-label={`${tCta("callNow")}: ${SITE_CONFIG.contacts.phoneDisplay}`}
          title={SITE_CONFIG.contacts.phoneDisplay}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0B1712]/90 text-ink-secondary backdrop-blur-sm transition-colors duration-150 hover:border-white/[0.18] hover:bg-[#13261E] hover:text-ink-primary"
        >
          <Phone className="h-4 w-4 stroke-[1.5]" />
        </a>
      </aside>

      {/* Правая тихая линия прогресса скролла (Desktop xl+) */}
      <aside
        aria-hidden="true"
        className="pointer-events-none hidden xl:flex fixed right-5 top-1/2 z-40 -translate-y-1/2 flex-col items-center"
      >
        <div className="relative h-24 w-[2px] overflow-hidden rounded-full bg-white/[0.07]">
          <motion.div
            style={{
              scaleY: prefersReducedMotion ? scrollYProgress : smoothProgress,
            }}
            className="h-full w-full origin-top rounded-full bg-[#9EB0A6]/60"
          />
        </div>
      </aside>

      {/* Компактная мобильная панель связи */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 xl:hidden">
        <a
          href={SITE_CONFIG.contacts.phoneHref}
          aria-label={`${tCta("callNow")}: ${SITE_CONFIG.contacts.phoneDisplay}`}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-[#0B1712]/95 text-ink-primary backdrop-blur-md active:scale-[0.98] transition-transform duration-150"
        >
          <Phone className="h-4 w-4 stroke-[1.5]" />
        </a>

        <a
          href={telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={tCta("writeTelegram")}
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#F4F7F5] px-4 text-xs font-medium text-[#06110D] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] active:scale-[0.98] transition-transform duration-150"
        >
          <TelegramIcon className="h-3.5 w-3.5 shrink-0" />
          <span>Telegram</span>
        </a>
      </div>
    </>
  );
}
