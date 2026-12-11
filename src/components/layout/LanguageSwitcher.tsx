"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { SUPPORTED_LOCALES, type AppLocale } from "@/data/types";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  /** Уникальный `layoutId` для разделения анимации между шапкой и мобильным меню */
  layoutGroupId?: string;
  size?: "sm" | "md";
  onSelectLocale?: () => void;
  className?: string;
}

/**
 * Переключатель языков `RU | UZ | EN` с плавной пружинной pill-подложкой (`layoutId`),
 * сохраняющий текущий URL-маршрут при смене локали.
 */
export function LanguageSwitcher({
  layoutGroupId = "header-locale-pill",
  size = "sm",
  onSelectLocale,
  className,
}: LanguageSwitcherProps) {
  const currentLocale = useLocale() as AppLocale;
  const pathname = usePathname();
  const t = useTranslations("localeSwitcher");
  const prefersReducedMotion = useReducedMotion();

  const itemPadding = size === "md" ? "px-4 py-1.5 text-xs" : "px-3 py-1 text-[11px]";

  return (
    <nav
      aria-label={t("label")}
      className={cn(
        "relative inline-flex items-center rounded-full border border-subtle bg-jungle-card/75 p-1 backdrop-blur-md",
        className
      )}
    >
      {SUPPORTED_LOCALES.map((loc, index) => {
        const isActive = loc === currentLocale;
        const fullLabel =
          loc === "ru"
            ? t("ruFull")
            : loc === "uz"
              ? t("uzFull")
              : t("enFull");

        return (
          <div key={loc} className="inline-flex items-center">
            {index > 0 ? (
              <span
                aria-hidden="true"
                className="mx-0.5 h-3 w-px bg-white/[0.08]"
              />
            ) : null}

            <Link
              href={pathname}
              locale={loc}
              scroll={false}
              onClick={onSelectLocale}
              aria-label={fullLabel}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "relative z-10 inline-flex items-center justify-center rounded-full font-mono font-semibold uppercase tracking-wider transition-colors duration-200",
                itemPadding,
                isActive
                  ? "text-[#06110D]"
                  : "text-ink-secondary hover:text-ink-primary"
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId={prefersReducedMotion ? undefined : layoutGroupId}
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 32,
                  }}
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-full bg-plumage-botanical shadow-botanical-glow"
                />
              ) : null}
              <span>{t(loc)}</span>
            </Link>
          </div>
        );
      })}
    </nav>
  );
}
