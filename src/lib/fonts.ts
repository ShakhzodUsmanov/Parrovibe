import { JetBrains_Mono, Manrope, Unbounded } from "next/font/google";

/**
 * Display-шрифт для массивных журнальных заголовков, фонового слова PARROVIBE и акцентов.
 * Полная поддержка кириллицы (RU) и расширенной латиницы (UZ / EN).
 */
export const displayFont = Unbounded({
  subsets: ["cyrillic", "cyrillic-ext", "latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

/**
 * Основной гротеск для чистого редакторского текста, карточек и описаний ухода.
 */
export const sansFont = Manrope({
  subsets: ["cyrillic", "cyrillic-ext", "latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

/**
 * Моноширинный шрифт для счетчиков секций (`01 / 05`), цен, колец питомника и характеристик.
 */
export const monoFont = JetBrains_Mono({
  subsets: ["cyrillic", "cyrillic-ext", "latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

/**
 * Готовая строка CSS-переменных шрифтов для корневого `<html>`.
 */
export const fontVariables = `${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`;
