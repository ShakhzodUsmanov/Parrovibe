import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { AppLocale, CurrencyCode } from "@/data/types";

/**
 * Объединяет Tailwind-классы без конфликтов специфичности.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Форматирует стоимость попугая, услуги или корма с учетом выбранного языка и валюты.
 * Цены на сайте ParroVibe всегда открыты и читаются в журнальном моноширинном стиле.
 */
export function formatPrice(
  amount: number,
  currency: CurrencyCode,
  locale: AppLocale = "ru"
): string {
  const grouped = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  if (currency === "USD") {
    return `$${grouped}`;
  }

  const uzsLabel: Record<AppLocale, string> = {
    ru: "сум",
    uz: "so‘m",
    en: "UZS",
  };

  return `${grouped} ${uzsLabel[locale]}`;
}
