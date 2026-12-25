/**
 * Базовые типы локализации и валюты для всего проекта ParroVibe.
 *
 * Поддерживаемые языки:
 * - `ru` — Русский (основной язык по умолчанию)
 * - `uz` — Узбекский (латиница)
 * - `en` — Английский
 */
export type AppLocale = "ru" | "uz" | "en";

/**
 * Список всех локалей в порядке отображения в переключателе языка.
 */
export const SUPPORTED_LOCALES: readonly AppLocale[] = ["ru", "uz", "en"] as const;

/**
 * Язык сайта по умолчанию.
 */
export const DEFAULT_LOCALE: AppLocale = "ru";

/**
 * Мультиязычная строка.
 * При добавлении нового попугая, услуги или статьи заполняйте все три поля (`ru`, `uz`, `en`).
 */
export interface LocalizedString {
  ru: string;
  uz: string;
  en: string;
}

/**
 * Поддерживаемые коды валют для отображения цен.
 * По умолчанию используется узбекский сум (`UZS`), при необходимости можно указать `USD`.
 */
export type CurrencyCode = "UZS" | "USD";

/**
 * Основные виды экзотических попугаев в ParroVibe.
 * - `jaco` — Жако (Африканский серый попугай)
 * - `ara` — Ара (Сине-желтый, Зеленокрылый, Скарлет и гибриды)
 * - `cockatoo` — Какаду (Желтохохлый, Молуккский и др.)
 * - `caique` — Каик (Черноголовый и Белобрюхий / Рыжеголовый каик)
 * - `lori` — Лори и Лорикеты (Радужные и гибридные лори)
 */
export type ParrotSpeciesId = "jaco" | "ara" | "cockatoo" | "caique" | "lori";

/**
 * Описание медиа-файла с подсказкой формата для системы плейсхолдеров `<MediaFrame />`.
 */
export interface MediaAsset {
  /** Путь к файлу внутри `/public`, например: `/images/parrots/jaco-richi-1.jpg` */
  src: string;
  /** Описание изображения на 3 языках (для SEO и доступности) */
  alt: LocalizedString;
  /** Рекомендуемое соотношение сторон */
  aspectRatio?: "4:5" | "1:1" | "16:9" | "3:4";
  /** Техническая подсказка для владельца сайта (показывается, пока реальное фото еще не загружено) */
  formatHint: string;
}

/**
 * Безопасно возвращает перевод строки для текущей локали с откатом на русский язык.
 */
export function getLocalizedText(
  value: LocalizedString,
  locale: AppLocale
): string {
  return value[locale] || value.ru;
}
