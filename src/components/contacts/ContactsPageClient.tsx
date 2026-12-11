"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { InstagramIcon, TelegramIcon } from "@/components/icons/SocialIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";
import {
  buildTelegramLink,
  getGeneralTelegramMessage,
  SITE_CONFIG,
} from "@/data/site.config";
import type { AppLocale } from "@/data/types";
import { cn } from "@/lib/utils";

/**
 * Клиентская часть страницы Контакты (`/contacts`):
 * - Двухколоночная асимметричная Bento-композиция (приоритетный Telegram, Телефон с inline-копированием без алертов,
 *   Instagram, График работы и Адрес из `SITE_CONFIG`).
 * - Полноразмерный темный контейнер карты Ташкента (автоматически рендерит `<iframe>` с темным CSS-фильтром,
 *   как только заполнено поле `SITE_CONFIG.location.mapEmbedUrl`, либо стилизованную векторную карту с пульсирующим 2D-пином).
 */
export function ContactsPageClient() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("contactsPage");
  const tPlaceholders = useTranslations("placeholders");
  const prefersReducedMotion = useReducedMotion();

  const [isCopied, setIsCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyPhone = async () => {
    const phoneToCopy = SITE_CONFIG.contacts.phoneDisplay;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(phoneToCopy);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = phoneToCopy;
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      setIsCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setIsCopied(false);
      }, 2400);
    } catch {
      setIsCopied(false);
    }
  };

  const mainTelegramHref = buildTelegramLink(getGeneralTelegramMessage(locale));

  const topicMessages: Record<
    "parrot" | "grooming" | "feed",
    Record<AppLocale, string>
  > = {
    parrot: {
      ru: "Здравствуйте, ParroVibe! Пишу со страницы контактов parrovibe.uz — хочу узнать об актуальных ручных попугаях и записаться на знакомство.",
      uz: "Assalomu alaykum, ParroVibe! parrovibe.uz aloqa sahifasidan yozyapman — sotuvdagi qo‘lga o‘rgatilgan to‘tilar bilan tanishmoqchiman.",
      en: "Hello ParroVibe! Writing from parrovibe.uz/contacts—I would like to ask about your available hand-reared parrots.",
    },
    grooming: {
      ru: "Здравствуйте, ParroVibe! Хочу записать попугая на спа-груминг / уточнить места в отеле-передержке.",
      uz: "Assalomu alaykum, ParroVibe! To‘timni spa-grumingga yozdirish yoki qushlar mehmonxonasidan joy so‘ramoqciman.",
      en: "Hello ParroVibe! I would like to book an avian grooming appointment or inquire about boarding suite dates.",
    },
    feed: {
      ru: "Здравствуйте, ParroVibe! Хочу заказать ваш фирменный корм собственного производства с доставкой по Ташкенту.",
      uz: "Assalomu alaykum, ParroVibe! Toshkent bo‘ylab yetkazib berish bilan mualliflik ozuqangizga buyurtma bermoqchiman.",
      en: "Hello ParroVibe! I would like to order your house-crafted parrot feed in Tashkent.",
    },
  };

  const mapEmbedUrl = SITE_CONFIG.location.mapEmbedUrl.trim();
  const hasLiveMapEmbed = mapEmbedUrl.length > 0;
  const { lat, lng } = SITE_CONFIG.location.coordinates;

  return (
    <main className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8 md:pt-36 xl:px-14">
      {/* ====================================================================
          ЖУРНАЛЬНАЯ ШАПКА КОНТАКТОВ
         ==================================================================== */}
      <header className="border-b border-subtle pb-10 md:pb-14">
        <div className="max-w-4xl space-y-5">
          <p className="editorial-eyebrow text-plumage-botanical">
            {t("eyebrow")}
          </p>

          <RevealText
            as="h1"
            text={t("title")}
            mode="words"
            className="editorial-h1 text-ink-primary"
          />

          <p className="editorial-lead max-w-2xl">{t("subtitle")}</p>
        </div>
      </header>

      {/* ====================================================================
          ДВУХКОЛОНОЧНАЯ АСИММЕТРИЧНАЯ BENTO-КОМПОЗИЦИЯ КОНТАКТОВ
         ==================================================================== */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Левая колонка (7/12): Приоритетный Telegram + График и Адрес */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          {/* 1. Приоритетная карточка Telegram (@shakhzod_0811) */}
          <article className="relative isolate flex flex-1 flex-col justify-between overflow-hidden rounded-[2.25rem] border border-plumage-coral/40 bg-gradient-to-br from-[#192F24] via-[#0D2119] to-[#06110D] p-7 shadow-bento sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-plumage-coral/18 blur-3xl"
            />

            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-plumage-botanical/35 bg-plumage-botanical/12 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-plumage-botanical">
                <span className="h-2 w-2 rounded-full bg-plumage-botanical shadow-[0_0_10px_#4ADE80]" />
                <span>{t("telegramPriorityTag")}</span>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
                  {t("telegramCardTitle")}
                </h2>
                <a
                  href={SITE_CONFIG.contacts.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-base font-semibold text-plumage-coral hover:underline underline-offset-4 sm:text-lg"
                >
                  {SITE_CONFIG.contacts.telegramHandle}
                </a>
              </div>

              <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                {t("telegramCardBody")}
              </p>

              {/* Быстрые предзаполненные темы обращения в 1 клик */}
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={buildTelegramLink(topicMessages.parrot[locale])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-subtle bg-jungle-canvas/70 px-3.5 py-1.5 font-mono text-xs text-ink-primary transition-colors hover:border-plumage-botanical/50 hover:text-plumage-botanical"
                >
                  • {t("quickTopicParrot")}
                </a>
                <a
                  href={buildTelegramLink(topicMessages.grooming[locale])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-subtle bg-jungle-canvas/70 px-3.5 py-1.5 font-mono text-xs text-ink-primary transition-colors hover:border-plumage-turquoise/50 hover:text-plumage-turquoise"
                >
                  • {t("quickTopicGrooming")}
                </a>
                <a
                  href={buildTelegramLink(topicMessages.feed[locale])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-subtle bg-jungle-canvas/70 px-3.5 py-1.5 font-mono text-xs text-ink-primary transition-colors hover:border-plumage-coral/50 hover:text-plumage-coral"
                >
                  • {t("quickTopicFeed")}
                </a>
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-2">
              <MagneticButton
                variant="primary"
                size="lg"
                externalHref={mainTelegramHref}
              >
                <TelegramIcon className="h-4 w-4" />
                <span>{t("telegramMainCta")}</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </article>

          {/* 2. График работы и Адрес в Ташкенте из site.config.ts */}
          <article className="bento-surface rounded-[2rem] p-7 sm:p-9 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-plumage-turquoise">
                {t("scheduleTag")}
              </span>
              <Clock className="h-5 w-5 text-plumage-turquoise" />
            </div>

            <h2 className="font-display text-xl font-bold text-ink-primary sm:text-2xl">
              {t("scheduleTitle")}
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-subtle bg-jungle-canvas/65 p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  <Clock className="h-3.5 w-3.5 text-plumage-botanical" />
                  <span>ParroVibe Hours</span>
                </span>
                <p className="font-mono text-sm font-semibold text-ink-primary">
                  {SITE_CONFIG.location.workingHours[locale]}
                </p>
              </div>

              <div className="rounded-2xl border border-subtle bg-jungle-canvas/65 p-4 space-y-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  <MapPin className="h-3.5 w-3.5 text-plumage-coral" />
                  <span>{SITE_CONFIG.location.city[locale]}</span>
                </span>
                <p className="font-medium text-sm text-ink-primary">
                  {SITE_CONFIG.location.addressLine[locale]}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-ink-secondary">
              {SITE_CONFIG.location.landmark[locale]} —{" "}
              {SITE_CONFIG.location.visitNote[locale]}
            </p>
          </article>
        </div>

        {/* Правая колонка (5/12): Телефон с inline-копированием + Instagram */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          {/* 3. Телефон +998 93 558 20 00 + кнопка «Скопировать номер» с inline-индикатором */}
          <article className="bento-surface flex flex-col justify-between rounded-[2rem] p-7 sm:p-9">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-plumage-botanical">
                  {t("phoneTag")}
                </span>
                <Phone className="h-5 w-5 text-plumage-botanical" />
              </div>

              <h2 className="font-display text-xl font-bold text-ink-primary">
                {t("phoneCardTitle")}
              </h2>

              {/* Крупная кликабельная ссылка tel:+998935582000 */}
              <a
                href={SITE_CONFIG.contacts.phoneHref}
                className="block rounded-2xl border border-strong bg-jungle-canvas/85 px-5 py-4 font-mono text-2xl font-semibold tracking-tight text-ink-primary transition-colors hover:border-plumage-botanical/60 hover:text-plumage-botanical sm:text-[1.65rem]"
              >
                {SITE_CONFIG.contacts.phoneDisplay}
              </a>

              <p className="text-xs sm:text-sm leading-relaxed text-ink-secondary">
                {t("phoneCardBody")}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={SITE_CONFIG.contacts.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-plumage-botanical px-5 py-3 text-xs sm:text-sm font-semibold text-[#06110D] shadow-botanical-glow transition-opacity hover:opacity-90"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>{t("callBtn")}</span>
              </a>

              {/* Кнопка копирования с плавным inline-индикатором «Скопировано!» */}
              <button
                type="button"
                onClick={handleCopyPhone}
                aria-live="polite"
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 font-mono text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plumage-botanical",
                  isCopied
                    ? "border-plumage-botanical bg-plumage-botanical/15 text-plumage-botanical"
                    : "border-strong bg-jungle-surface text-ink-primary hover:border-plumage-botanical/50"
                )}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isCopied ? (
                    <motion.span
                      key="copied"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 5 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -5 }
                      }
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>{t("copiedInline")}</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 5 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -5 }
                      }
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{t("copyBtn")}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </article>

          {/* 4. Карточка Instagram (@parrovibe) */}
          <article className="bento-surface flex flex-1 flex-col justify-between rounded-[2rem] p-7 sm:p-9">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-plumage-coral">
                  {t("instagramTag")}
                </span>
                <InstagramIcon className="h-5 w-5 text-plumage-coral" />
              </div>

              <h2 className="font-display text-xl font-bold text-ink-primary sm:text-2xl">
                {t("instagramCardTitle")}
              </h2>

              <p className="text-xs sm:text-sm leading-relaxed text-ink-secondary">
                {t("instagramCardBody")}
              </p>
            </div>

            <div className="mt-6 pt-2">
              <a
                href={SITE_CONFIG.contacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-strong bg-jungle-surface px-6 py-3.5 text-sm font-medium text-ink-primary transition-all duration-300 hover:border-plumage-coral/60 hover:bg-jungle-hover"
              >
                <InstagramIcon className="h-4 w-4 text-plumage-coral" />
                <span>{t("instagramBtn")}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* ====================================================================
          СЕКЦИЯ ГЕОЛОКАЦИИ (DARK MAP CONTAINER + ЯНДЕКС / GOOGLE КАРТЫ)
         ==================================================================== */}
      <section className="mt-16 border-t border-subtle pt-16 md:mt-24 md:pt-20">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="editorial-eyebrow text-plumage-turquoise">
              {t("mapEyebrow")}
            </p>
            <RevealText
              as="h2"
              text={t("mapTitle")}
              mode="words"
              className="editorial-h2 text-ink-primary"
            />
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {t("mapSubtitle")}
            </p>
          </div>

          {/* Внешние кнопки построения маршрута (управляются из SITE_CONFIG.location) */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.location.yandexMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs sm:text-sm font-medium text-ink-primary transition-colors hover:border-plumage-coral/50 hover:text-plumage-coral"
            >
              <Navigation className="h-4 w-4 text-plumage-coral" />
              <span>{t("openYandexMaps")}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={SITE_CONFIG.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs sm:text-sm font-medium text-ink-primary transition-colors hover:border-plumage-botanical/50 hover:text-plumage-botanical"
            >
              <MapPin className="h-4 w-4 text-plumage-botanical" />
              <span>{t("openGoogleMaps")}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Контейнер карты Dark Jungle */}
        <div className="relative h-[420px] w-full overflow-hidden rounded-[2.25rem] border border-strong bg-[#07140F] shadow-bento sm:h-[480px]">
          {hasLiveMapEmbed ? (
            /* Живой виджет Яндекс.Карт или Google Maps с темным изумрудным CSS-фильтром.
               Активируется автоматически, как только заполнено поле SITE_CONFIG.location.mapEmbedUrl! */
            <iframe
              src={mapEmbedUrl}
              title={t("mapLiveBadge")}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              style={{
                filter:
                  "grayscale(0.72) invert(0.9) contrast(1.08) hue-rotate(122deg) brightness(0.88)",
              }}
            />
          ) : (
            /* Художественная топографическая Dark Jungle карта-заглушка Ташкента с пульсирующим 2D-пином */
            <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-9">
              {/* Векторная сетка кварталов, магистралей и водной артерии Ташкента */}
              <svg
                viewBox="0 0 1200 520"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <pattern
                    id="tashkentMapGrid"
                    width="60"
                    height="60"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 60 0 L 0 0 0 60"
                      fill="none"
                      stroke="rgba(180, 230, 200, 0.055)"
                      strokeWidth="1"
                    />
                  </pattern>
                  <radialGradient
                    id="pinRadarGlow"
                    cx="50%"
                    cy="50%"
                    r="50%"
                  >
                    <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.22" />
                    <stop offset="55%" stopColor="#0B1D16" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#06110D" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <rect width="1200" height="520" fill="url(#tashkentMapGrid)" />
                <circle cx="600" cy="245" r="230" fill="url(#pinRadarGlow)" />

                {/* Стилизованное русло канала Анхор / Бозсу */}
                <path
                  d="M120 490C290 390 430 330 565 255C705 178 855 118 1090 30"
                  stroke="#00C2FF"
                  strokeOpacity="0.18"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M120 490C290 390 430 330 565 255C705 178 855 118 1090 30"
                  stroke="#00C2FF"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                />

                {/* Кольцевые и радиальные проспекты */}
                <circle
                  cx="600"
                  cy="245"
                  r="145"
                  stroke="rgba(180, 230, 200, 0.12)"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                />
                <circle
                  cx="600"
                  cy="245"
                  r="82"
                  stroke="rgba(74, 222, 128, 0.22)"
                  strokeWidth="1.2"
                />
                <path
                  d="M0 245H1200M600 0V520M220 0L940 520M980 0L240 520"
                  stroke="rgba(180, 230, 200, 0.08)"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Верхняя строка координат */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <span className="glass-deep inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-plumage-botanical">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{SITE_CONFIG.location.city[locale]}</span>
                </span>

                <span className="glass-deep rounded-full px-3.5 py-1.5 font-mono text-[11px] text-ink-secondary">
                  {lat.toFixed(4)}° N • {lng.toFixed(4)}° E
                </span>
              </div>

              {/* Центральный пульсирующий 2D-пин ParroVibe */}
              <div className="relative z-10 my-auto flex flex-col items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="absolute h-16 w-16 animate-ping rounded-full bg-plumage-coral/25"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute h-11 w-11 rounded-full border border-plumage-botanical/45 bg-plumage-botanical/15"
                  />
                  <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-plumage-coral shadow-coral-glow">
                    <span className="h-2 w-2 rounded-full bg-ink-primary" />
                  </span>
                </div>

                <div className="glass-deep mt-4 rounded-2xl px-4 py-2.5 text-center shadow-lg">
                  <p className="font-display text-xs sm:text-sm font-bold text-ink-primary">
                    {t("pinLabel")}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-ink-secondary">
                    {SITE_CONFIG.location.addressLine[locale]}
                  </p>
                </div>
              </div>

              {/* Нижняя инструкция владельцу по вставке живого iframe Яндекс/Google Карт */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <div className="glass-deep max-w-xl rounded-2xl px-4 py-3 text-xs leading-relaxed text-ink-secondary">
                  <span className="font-mono font-semibold text-plumage-turquoise">
                    {tPlaceholders("mapInstructionTitle")}:{" "}
                  </span>
                  <span>{tPlaceholders("mapInstructionBody")}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
