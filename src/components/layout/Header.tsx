"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { InstagramIcon, TelegramIcon } from "@/components/icons/SocialIcons";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  buildTelegramLink,
  getGeneralTelegramMessage,
  SITE_CONFIG,
} from "@/data/site.config";
import type { AppLocale } from "@/data/types";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const MENU_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Sticky Glass Header с плавным переходом из прозрачного состояния в глубокое темное матовое стекло,
 * переключателем языков `RU | UZ | EN`, быстрой кнопкой Telegram и полноэкранным 2D-мобильным меню.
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

  // Отслеживание позиции скролла для эффекта матового стекла
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Блокировка прокрутки фона и закрытие по клавише Escape при открытом мобильном меню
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
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-editorial",
          isScrolled || isMobileMenuOpen
            ? "bg-[#06110D]/84 py-3.5 backdrop-blur-xl shadow-[0_20px_54px_-24px_rgba(0,0,0,0.92)]"
            : "bg-transparent py-5 md:py-6"
        )}
      >
        {/* Тонкая ботаническая линия при скролле */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-plumage-botanical/35 to-transparent transition-opacity duration-500",
            isScrolled && !isMobileMenuOpen ? "opacity-100" : "opacity-0"
          )}
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 xl:px-14">
          {/* Бренд-логотип */}
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="relative z-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plumage-botanical rounded-xl"
          >
            <BrandLogo size="md" />
          </Link>

          {/* Навигация на Desktop (lg+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-full border border-subtle bg-jungle-surface/65 px-2 py-1.5 backdrop-blur-md"
          >
            {SITE_CONFIG.navigation.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  title={
                    item.key === "guide"
                      ? tNav("guideFull")
                      : item.key === "services"
                        ? tNav("servicesFull")
                        : tNav(item.key)
                  }
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200",
                    active
                      ? "text-ink-primary"
                      : "text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId={
                        prefersReducedMotion ? undefined : "desktop-active-nav"
                      }
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full border border-plumage-botanical/30 bg-jungle-card"
                    />
                  ) : null}
                  <span className="inline-flex items-center gap-1.5">
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-plumage-botanical"
                      />
                    ) : null}
                    <span>{tNav(item.key)}</span>
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Правый блок: Переключатель языка + Быстрый Telegram + Бургер */}
          <div className="relative z-50 flex items-center gap-2.5 sm:gap-3">
            <div className="hidden sm:block">
              <LanguageSwitcher layoutGroupId="header-locale-pill" size="sm" />
            </div>

            <div className="hidden md:block">
              <MagneticButton
                variant="primary"
                size="sm"
                externalHref={telegramHref}
                ariaLabel={tCta("writeTelegram")}
              >
                <TelegramIcon className="h-3.5 w-3.5" />
                <span>{tNav("headerTelegram")}</span>
              </MagneticButton>
            </div>

            {/* Кнопка полноэкранного мобильного меню (< lg) */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="parrovibe-mobile-menu"
              aria-label={
                isMobileMenuOpen ? tNav("closeMenu") : tNav("openMenu")
              }
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-strong bg-jungle-card/90 text-ink-primary transition-colors hover:border-plumage-botanical/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plumage-botanical"
            >
              <span className="relative flex h-3.5 w-4.5 flex-col justify-between">
                <span
                  className={cn(
                    "block h-[1.8px] w-full rounded-full bg-current transition-transform duration-300 ease-editorial origin-center",
                    isMobileMenuOpen && "translate-y-[6px] rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "block h-[1.8px] w-3/4 self-end rounded-full bg-plumage-botanical transition-all duration-300 ease-editorial",
                    isMobileMenuOpen && "w-full -translate-y-[6px] -rotate-45 bg-plumage-coral"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Полноэкранное 2D-мобильное меню (Dark Jungle Curtain Reveal) */}
      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            id="parrovibe-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 1, clipPath: "inset(0% 0% 100% 0%)" }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 1, clipPath: "inset(0% 0% 100% 0%)" }
            }
            transition={{ duration: 0.55, ease: MENU_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#06110D]/98 px-6 pb-8 pt-24 backdrop-blur-2xl lg:hidden"
          >
            {/* Фоновый органический силуэт листа внутри мобильного меню */}
            <svg
              viewBox="0 0 360 360"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 top-20 h-80 w-80 opacity-[0.07]"
            >
              <path
                d="M332 42C196 86 98 182 44 318C164 282 268 192 332 42Z"
                fill="#4ADE80"
              />
            </svg>

            {/* Список разделов со staggered-анимацией */}
            <div className="relative z-10 my-auto py-4">
              <p className="editorial-eyebrow text-plumage-botanical mb-6">
                {tNav("mobileSubtitle")}
              </p>

              <nav aria-label="Mobile menu links" className="space-y-3">
                {SITE_CONFIG.navigation.map((item, index) => {
                  const active = isRouteActive(item.href);
                  const displayLabel =
                    item.key === "guide"
                      ? tNav("guideFull")
                      : item.key === "services"
                        ? tNav("servicesFull")
                        : tNav(item.key);

                  return (
                    <motion.div
                      key={item.key}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 24 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.12 + index * 0.055,
                        duration: 0.48,
                        ease: MENU_EASE,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          "group flex items-baseline justify-between border-b border-subtle py-3.5 transition-colors",
                          active
                            ? "border-plumage-botanical/40 text-plumage-botanical"
                            : "text-ink-primary hover:text-plumage-coral"
                        )}
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-xs text-ink-muted">
                            0{index + 1}
                          </span>
                          <span className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                            {displayLabel}
                          </span>
                        </span>
                        <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-current" />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            {/* Нижний блок мобильного меню: Язык + Контакты + Прямой Telegram */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.45, ease: MENU_EASE }}
              className="relative z-10 space-y-5 border-t border-subtle pt-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <LanguageSwitcher
                  layoutGroupId="mobile-locale-pill"
                  size="md"
                  onSelectLocale={() => setIsMobileMenuOpen(false)}
                />

                <a
                  href={SITE_CONFIG.contacts.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary hover:text-ink-primary"
                >
                  <InstagramIcon className="h-4 w-4 text-plumage-botanical" />
                  <span>{SITE_CONFIG.contacts.instagramHandle}</span>
                </a>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-plumage-coral px-6 py-3.5 text-sm font-semibold text-ink-primary shadow-coral-glow"
                >
                  <TelegramIcon className="h-4 w-4" />
                  <span>{tCta("writeTelegram")}</span>
                </a>

                <a
                  href={SITE_CONFIG.contacts.phoneHref}
                  className="glass-panel inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 font-mono text-sm text-ink-primary"
                >
                  <Phone className="h-4 w-4 text-plumage-botanical" />
                  <span>{SITE_CONFIG.contacts.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
