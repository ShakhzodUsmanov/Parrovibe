import { JetBrains_Mono, Manrope, Unbounded } from "next/font/google";

/**
 * Display-шрифт (Variable WOFF2 — 1 компактный файл вместо 4 отдельных начертаний).
 * Полная поддержка кириллицы (RU) и расширенной латиницы (UZ / EN).
 */
export const displayFont = Unbounded({
  subsets: ["cyrillic", "latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

/**
 * Основной гротеск (Variable WOFF2) для редакторского текста, карточек и описаний ухода.
 */
export const sansFont = Manrope({
  subsets: ["cyrillic", "latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

/**
 * Моноширинный шрифт (Variable WOFF2) для счетчиков, цен и таксономии.
 * `preload: false`, чтобы не конкурировать с фотографией первого экрана и основным заголовком за канал сети.
 */
export const monoFont = JetBrains_Mono({
  subsets: ["cyrillic", "latin"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

/**
 * Готовая строка CSS-переменных шрифтов для корневого `<html>`.
 */
export const fontVariables = `${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`;
