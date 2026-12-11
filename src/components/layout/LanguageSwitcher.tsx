"use client";

import { useLocale, useTranslations } from "next-intl";
import { SUPPORTED_LOCALES, type AppLocale } from "@/data/types";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  layoutGroupId?: string;
  size?: "sm" | "md";
  onSelectLocale?: () => void;
  className?: string;
}

const LOCALE_SHORT_LABELS: Record<AppLocale, string> = {
  ru: "Ru",
  uz: "Uz",
  en: "En",
};

/**
 * Спокойный переключатель языка `Ru / Uz / En` без неоновых свечений:
 * вложенный радиус (`8px` контейнер − `4px` отступ = `4px` кнопка) и шаг поверхности для активного языка.
 */
export function LanguageSwitcher({
  size = "sm",
  onSelectLocale,
  className,
}: LanguageSwitcherProps) {
  const currentLocale = useLocale() as AppLocale;
  const pathname = usePathname();
  const t = useTranslations("localeSwitcher");

  const itemClasses =
    size === "md" ? "h-8 px-3 text-xs" : "h-7 px-2.5 text-xs";

  return (
    <nav
      aria-label={t("label")}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-lg border border-white/[0.08] bg-[#0B1712]/85 p-1",
        className
      )}
    >
      {SUPPORTED_LOCALES.map((loc) => {
        const isActive = loc === currentLocale;
        const fullLabel =
          loc === "ru"
            ? t("ruFull")
            : loc === "uz"
              ? t("uzFull")
              : t("enFull");

        return (
          <Link
            key={loc}
            href={pathname}
            locale={loc}
            scroll={false}
            onClick={onSelectLocale}
            aria-label={fullLabel}
            aria-current={isActive ? "true" : undefined}
            className={cn(
              "inline-flex items-center justify-center rounded-[5px] font-sans font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
              itemClasses,
              isActive
                ? "bg-[#192D24] text-ink-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                : "text-ink-secondary hover:text-ink-primary"
            )}
          >
            {LOCALE_SHORT_LABELS[loc]}
          </Link>
        );
      })}
    </nav>
  );
}
