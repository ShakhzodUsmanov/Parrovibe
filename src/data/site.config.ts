import type { AppLocale, LocalizedString } from "./types";

/**
 * Центральная конфигурация бренда, контактов и навигации ParroVibe (`parrovibe.uz`).
 *
 * КАК РЕДАКТИРОВАТЬ:
 * - Чтобы изменить телефон, Telegram или Instagram — обновите блок `contacts`.
 * - Чтобы указать точный адрес и координаты карты в Ташкенте — обновите блок `location`.
 */
export interface SiteConfig {
  brand: {
    name: string;
    domain: string;
    siteUrl: string;
    foundedYear: number;
    tagline: LocalizedString;
    description: LocalizedString;
  };
  contacts: {
    /** Отформатированный номер для отображения на экране */
    phoneDisplay: string;
    /** Чистый номер в международном формате для ссылки `tel:` */
    phoneRaw: string;
    /** Готовая ссылка `tel:+998935582000` */
    phoneHref: string;
    /** Имя пользователя в Telegram без `@` */
    telegramUsername: string;
    /** Отображаемый ник в Telegram с `@` */
    telegramHandle: string;
    /** Прямая ссылка на Telegram */
    telegramUrl: string;
    /** Имя профиля Instagram без `@` */
    instagramUsername: string;
    /** Отображаемый ник Instagram с `@` */
    instagramHandle: string;
    /** Прямая ссылка на Instagram */
    instagramUrl: string;
  };
  location: {
    city: LocalizedString;
    /** Замените `[Указать адрес]` на реальную улицу и дом питомника/студии */
    addressLine: LocalizedString;
    landmark: LocalizedString;
    workingHours: LocalizedString;
    visitNote: LocalizedString;
    /** Координаты Ташкента (замените на точные координаты вашей точки) */
    coordinates: {
      lat: number;
      lng: number;
      zoom: number;
    };
    /**
     * Сюда можно вставить `src` из iframe Яндекс.Карт или Google Maps.
     * Пока поле пустое (`""`), сайт отображает фирменную стилизованную карту Dark Jungle.
     */
    mapEmbedUrl: string;
    /** Прямая ссылка «Открыть в Яндекс Картах» (замените на карточку вашей организации) */
    yandexMapsUrl: string;
    /** Прямая ссылка «Открыть в Google Maps» (замените на вашу точку Google Maps) */
    googleMapsUrl: string;
  };
  navigation: ReadonlyArray<{
    key: "home" | "parrots" | "services" | "guide" | "contacts";
    href: string;
  }>;
}

export const SITE_CONFIG: SiteConfig = {
  brand: {
    name: "ParroVibe",
    domain: "parrovibe.uz",
    siteUrl: "https://parrovibe.uz",
    foundedYear: 2024,
    tagline: {
      ru: "Питомник экзотических попугаев, студия тропического груминга и авторский корм в Ташкенте",
      uz: "Toshkentdagi ekzotik to‘tilar pitomnigi, tropik gruming studiyasi va mualliflik ozuqasi",
      en: "Exotic Parrot Sanctuary, Tropical Grooming Studio & Artisanal Nutrition in Tashkent",
    },
    description: {
      ru: "Ручные выкормыши Жако, Ара и Какаду с документами, бережный груминг, отель-передержка для птиц и натуральные кормовые смеси собственного производства.",
      uz: "Hujjatli qo‘lda boqilgan Jako, Ara va Kakadu to‘tilari, ehtiyotkor gruming, qushlar mehmonxonasi va o‘zimizda ishlab chiqarilgan tabiiy ozuqa aralashmalari.",
      en: "Hand-reared African Grey, Macaw, and Cockatoo parrots with full documentation, gentle avian grooming, boutique boarding, and house-crafted natural feed blends.",
    },
  },
  contacts: {
    phoneDisplay: "+998 93 558 20 00",
    phoneRaw: "+998935582000",
    phoneHref: "tel:+998935582000",
    telegramUsername: "shakhzod_0811",
    telegramHandle: "@shakhzod_0811",
    telegramUrl: "https://t.me/shakhzod_0811",
    instagramUsername: "parrovibe",
    instagramHandle: "@parrovibe",
    instagramUrl: "https://instagram.com/parrovibe",
  },
  location: {
    city: {
      ru: "Ташкент, Узбекистан",
      uz: "Toshkent, O‘zbekiston",
      en: "Tashkent, Uzbekistan",
    },
    addressLine: {
      ru: "Ташкентская обл., Зангиатинский район, н.п. Харакат, ул. Дархон, 19А",
      uz: "Toshkent viloyati, Zangiota tumani, Harakat aholi punkti, Darxon ko‘chasi, 19A",
      en: "Tashkent Region, Zangiata District, Harakat, Darkhon Street, 19A",
    },
    landmark: {
      ru: "Ориентир: махалля Дархон (Зангиата) — визит по предварительной записи",
      uz: "Mo‘ljal: Darxon mahallasi (Zangiota) — tashrif oldindan yozilish orqali",
      en: "Landmark: Darkhon area (Zangiata) — private visits by appointment",
    },
    workingHours: {
      ru: "Ежедневно: 10:00 — 20:00",
      uz: "Har kuni: 10:00 — 20:00",
      en: "Daily: 10:00 — 20:00",
    },
    visitNote: {
      ru: "Индивидуальное знакомство с птицами и запись на груминг проводятся по предварительному согласованию времени, чтобы исключить стресс у попугаев.",
      uz: "Qushlar bilan individual tanishuv va grumingga yozilish to‘tilarda stress bo‘lmasligi uchun oldindan kelishilgan vaqtda o‘tkaziladi.",
      en: "Private bird introductions and grooming sessions are scheduled by appointment to maintain a calm, stress-free sanctuary environment.",
    },
    coordinates: {
      lat: 41.304974,
      lng: 69.120798,
      zoom: 17,
    },
    mapEmbedUrl:
      "https://yandex.uz/map-widget/v1/org/parrovibe/213588708698/?ll=69.120798%2C41.304974&z=17",
    yandexMapsUrl:
      "https://yandex.uz/maps/org/parrovibe/213588708698/?ll=69.120798%2C41.304974&z=17",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=41.304974,69.120798",
  },
  navigation: [
    { key: "home", href: "/" },
    { key: "parrots", href: "/parrots" },
    { key: "guide", href: "/guide" },
    { key: "services", href: "/services" },
    { key: "contacts", href: "/contacts" },
  ],
};

/**
 * Генерирует прямую ссылку в Telegram (`@shakhzod_0811`) с предзаполненным текстом сообщения.
 *
 * @param message Текст сообщения, который автоматически подставится в поле ввода Telegram у клиента.
 * @returns Полный URL вида `https://t.me/shakhzod_0811?text=...`
 */
export function buildTelegramLink(message: string): string {
  const trimmed = message.trim();
  if (!trimmed) {
    return SITE_CONFIG.contacts.telegramUrl;
  }
  return `${SITE_CONFIG.contacts.telegramUrl}?text=${encodeURIComponent(trimmed)}`;
}

/**
 * Стандартное приветственное сообщение для общей кнопки связи в Telegram на выбранном языке.
 */
export function getGeneralTelegramMessage(locale: AppLocale): string {
  const messages: LocalizedString = {
    ru: "Здравствуйте, ParroVibe! Хочу получить консультацию по попугаям и услугам.",
    uz: "Assalomu alaykum, ParroVibe! To‘tilar va xizmatlar bo‘yicha maslahat olmoqchiman.",
    en: "Hello ParroVibe! I would like to get a consultation regarding your parrots and services.",
  };
  return messages[locale];
}
