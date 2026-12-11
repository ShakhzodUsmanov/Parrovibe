"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { InstagramIcon, TelegramIcon } from "@/components/icons/SocialIcons";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import {
  buildTelegramLink,
  getGeneralTelegramMessage,
  SITE_CONFIG,
} from "@/data/site.config";
import type { AppLocale } from "@/data/types";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Спокойная навигационная шапка фиксированной высоты `64px` (`h-16`) на сетке 4px:
 * - Никаких плавающих pill-капсул, неоновых точек и изменения высоты при скролле.
 * - Логотип, чистые текстовые ссылки с тихим шагом поверхности на активном пункте,
 *   переключатель `Ru / Uz / En` и одна сдержанная кнопка связи в Telegram.
 */
export function Header() {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const tNav = useTranslations("nav");
  const tCta = useTranslations("cta");
  const prefersReducedMotion = useReducedMotion();
  const { lenis } = useSmoothScroll();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const telegramHref = buildTelegramLink(getGeneralTelegramMessage(locale));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      lenis?.start();
      document.body.style.overflow = "";
      return;
    }

    lenis?.stop();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen, lenis]);

  const isRouteActive = (href: string): boolean => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-16 border-b transition-[background-color,border-color] duration-200",
          isScrolled || isMobileMenuOpen
            ? "border-white/[0.08] bg-[#06110D]/92 backdrop-blur-md"
            : "border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-6 sm:px-8 lg:px-12">
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="relative z-50 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <BrandLogo size="md" />
          </Link>

          {/* Тихая горизонтальная навигация: высота строки 36px (`h-9`), шаг 4px (`gap-1`) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {SITE_CONFIG.navigation.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex h-9 items-center rounded-lg px-3.5 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
                    active
                      ? "bg-white/[0.08] font-medium text-ink-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                      : "font-normal text-ink-secondary hover:bg-white/[0.04] hover:text-ink-primary"
                  )}
                >
                  {tNav(item.key)}
                </Link>
              );
            })}
          </nav>

          {/* Правая группа контролов: язык + одна спокойная кнопка Telegram + мобильное меню */}
          <div className="relative z-50 flex items-center gap-2.5">
            <div className="hidden sm:block">
              <LanguageSwitcher size="sm" />
            </div>

            <a
              href={telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={tCta("writeTelegram")}
              className="hidden md:inline-flex h-9 items-center gap-2 rounded-lg bg-[#F4F7F5] px-4 text-sm font-medium text-[#06110D] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] transition-[background-color,transform] duration-150 hover:bg-[#E2EAE5] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              <TelegramIcon className="h-4 w-4 shrink-0" />
              <span>{tNav("headerTelegram")}</span>
            </a>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="parrovibe-mobile-menu"
              aria-label={
                isMobileMenuOpen ? tNav("closeMenu") : tNav("openMenu")
              }
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#0C1B15] text-ink-primary transition-colors duration-150 hover:bg-[#13281F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4 stroke-[1.75]" />
              ) : (
                <Menu className="h-4 w-4 stroke-[1.75]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Чистое мобильное меню без лишних декоративных пятен и кричащего капса */}
      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            id="parrovibe-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#06110D] px-6 pb-8 pt-20 lg:hidden"
          >
            <div className="space-y-6">
              <p className="text-sm text-ink-secondary">
                {tNav("mobileSubtitle")}
              </p>

              <nav aria-label="Mobile menu links" className="space-y-1">
                {SITE_CONFIG.navigation.map((item) => {
                  const active = isRouteActive(item.href);
                  const displayLabel =
                    item.key === "guide"
                      ? tNav("guideFull")
                      : item.key === "services"
                        ? tNav("servicesFull")
                        : tNav(item.key);

                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "flex h-12 items-center justify-between rounded-xl px-4 text-base transition-colors duration-150",
                        active
                          ? "bg-[#12241C] font-medium text-ink-primary"
                          : "font-normal text-ink-secondary hover:bg-white/[0.04] hover:text-ink-primary"
                      )}
                    >
                      <span>{displayLabel}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-4 border-t border-white/[0.08] pt-6">
              <div className="flex items-center justify-between gap-4">
                <LanguageSwitcher
                  size="md"
                  onSelectLocale={() => setIsMobileMenuOpen(false)}
                />

                <a
                  href={SITE_CONFIG.contacts.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-ink-secondary transition-colors hover:text-ink-primary"
                >
                  <InstagramIcon className="h-4 w-4 stroke-[1.5]" />
                  <span>{SITE_CONFIG.contacts.instagramHandle}</span>
                </a>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#F4F7F5] px-5 text-sm font-medium text-[#06110D]"
                >
                  <TelegramIcon className="h-4 w-4" />
                  <span>{tCta("writeTelegram")}</span>
                </a>

                <a
                  href={SITE_CONFIG.contacts.phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[#0E1E17] px-5 font-mono text-sm text-ink-primary tabular-nums"
                >
                  <Phone className="h-4 w-4 stroke-[1.5] text-ink-secondary" />
                  <span>{SITE_CONFIG.contacts.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
