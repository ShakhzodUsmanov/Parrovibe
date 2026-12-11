"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";
import {
  buildTelegramLink,
  getGeneralTelegramMessage,
} from "@/data/site.config";
import type { AppLocale } from "@/data/types";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const HERO_CUTOUT_PATH = "/images/hero/hero-parrot.png";

/**
 * SECTION 01 / 06 — LAYERED DEPTH 2D PARALLAX HERO
 * - Слой 0: Глубокий ночной полог джунглей, тропическая дымка и капли росы (чистый CSS GPU).
 * - Слой 1 (задний, z-10): Монументальная типографика `PARROVIBE` во всю ширину экрана.
 * - Слой 2 (средний, z-20): Центральный попугай (прозрачный PNG `/images/hero/hero-parrot.png`
 *   или встроенный многослойный художественный силуэт Ара), перекрывающий буквы заголовка.
 * - Слой 3 (передний, z-30): Размытые 2D-листья монстеры и перья с разной скоростью параллакса
 *   при скролле (`GSAP ScrollTrigger`) и движении мыши (`gsap.quickTo`).
 */
export function HeroSection() {
  const locale = useLocale() as AppLocale;
  const tHero = useTranslations("home.hero");
  const tFraming = useTranslations("framing");

  const sectionRef = useRef<HTMLElement | null>(null);
  const wordmarkBackRef = useRef<HTMLDivElement | null>(null);
  const wordmarkEchoRef = useRef<HTMLDivElement | null>(null);
  const parrotSubjectRef = useRef<HTMLDivElement | null>(null);
  const fgLeafLeftRef = useRef<HTMLDivElement | null>(null);
  const fgFeatherRightRef = useRef<HTMLDivElement | null>(null);
  const fgFrondBottomRef = useRef<HTMLDivElement | null>(null);
  const cutoutImgRef = useRef<HTMLImageElement | null>(null);

  const [hasRealCutout, setHasRealCutout] = useState(false);
  const [cutoutFailed, setCutoutFailed] = useState(false);

  const telegramHref = buildTelegramLink(getGeneralTelegramMessage(locale));

  // Проверка кешированного PNG-выреза до гидрации
  useEffect(() => {
    const img = cutoutImgRef.current;
    if (!img) {
      return;
    }
    if (img.complete) {
      if (img.naturalWidth > 0) {
        setHasRealCutout(true);
      } else {
        setCutoutFailed(true);
      }
    }
  }, []);

  // 2D GSAP ScrollTrigger + деликатный Mouse Parallax (60 FPS, уважает prefers-reduced-motion)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.65,
        },
      });

      if (wordmarkBackRef.current) {
        scrollTl.to(
          wordmarkBackRef.current,
          { yPercent: 28, scale: 0.96, opacity: 0.32, ease: "none" },
          0
        );
      }
      if (wordmarkEchoRef.current) {
        scrollTl.to(
          wordmarkEchoRef.current,
          { yPercent: 28, scale: 0.96, opacity: 0.12, ease: "none" },
          0
        );
      }
      if (parrotSubjectRef.current) {
        scrollTl.to(
          parrotSubjectRef.current,
          { yPercent: -13, scale: 1.03, ease: "none" },
          0
        );
      }
      if (fgLeafLeftRef.current) {
        scrollTl.to(
          fgLeafLeftRef.current,
          { yPercent: -36, rotation: -6, ease: "none" },
          0
        );
      }
      if (fgFeatherRightRef.current) {
        scrollTl.to(
          fgFeatherRightRef.current,
          { yPercent: -46, rotation: 9, ease: "none" },
          0
        );
      }
      if (fgFrondBottomRef.current) {
        scrollTl.to(
          fgFrondBottomRef.current,
          { yPercent: -26, rotation: -4, ease: "none" },
          0
        );
      }
    }, section);

    // Легкий 2D-параллакс курсора только на устройствах с точным указателем
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) {
      return () => {
        ctx.revert();
      };
    }

    const wordX = wordmarkBackRef.current
      ? gsap.quickTo(wordmarkBackRef.current, "x", {
          duration: 0.9,
          ease: "power3.out",
        })
      : null;
    const wordY = wordmarkBackRef.current
      ? gsap.quickTo(wordmarkBackRef.current, "y", {
          duration: 0.9,
          ease: "power3.out",
        })
      : null;
    const echoX = wordmarkEchoRef.current
      ? gsap.quickTo(wordmarkEchoRef.current, "x", {
          duration: 0.9,
          ease: "power3.out",
        })
      : null;
    const echoY = wordmarkEchoRef.current
      ? gsap.quickTo(wordmarkEchoRef.current, "y", {
          duration: 0.9,
          ease: "power3.out",
        })
      : null;
    const birdX = parrotSubjectRef.current
      ? gsap.quickTo(parrotSubjectRef.current, "x", {
          duration: 0.75,
          ease: "power3.out",
        })
      : null;
    const birdY = parrotSubjectRef.current
      ? gsap.quickTo(parrotSubjectRef.current, "y", {
          duration: 0.75,
          ease: "power3.out",
        })
      : null;
    const leafLX = fgLeafLeftRef.current
      ? gsap.quickTo(fgLeafLeftRef.current, "x", {
          duration: 0.65,
          ease: "power3.out",
        })
      : null;
    const leafLY = fgLeafLeftRef.current
      ? gsap.quickTo(fgLeafLeftRef.current, "y", {
          duration: 0.65,
          ease: "power3.out",
        })
      : null;
    const featherRX = fgFeatherRightRef.current
      ? gsap.quickTo(fgFeatherRightRef.current, "x", {
          duration: 0.6,
          ease: "power3.out",
        })
      : null;
    const featherRY = fgFeatherRightRef.current
      ? gsap.quickTo(fgFeatherRightRef.current, "y", {
          duration: 0.6,
          ease: "power3.out",
        })
      : null;

    const handlePointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth - 0.5) * 2;
      const ny = (event.clientY / window.innerHeight - 0.5) * 2;

      wordX?.(-nx * 16);
      wordY?.(-ny * 8);
      echoX?.(-nx * 16);
      echoY?.(-ny * 8);

      birdX?.(nx * 18);
      birdY?.(ny * 11);

      leafLX?.(nx * 32);
      leafLY?.(ny * 22);

      featherRX?.(-nx * 36);
      featherRY?.(-ny * 24);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-dvh flex-col justify-between overflow-hidden pb-12 pt-24 sm:pt-28 lg:pb-16 lg:pt-32"
    >
      {/* ====================================================================
          СЛОЙ 0 (z-0): Ночные джунгли, тропическая дымка и капли росы
         ==================================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Изумрудно-коралловый ореол позади центральной фигуры попугая */}
        <div
          className="animate-canopy-mist absolute left-1/2 top-[34%] h-[28rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 77, 46, 0.16) 0%, rgba(20, 74, 52, 0.34) 44%, rgba(6, 17, 13, 0) 74%)",
          }}
        />

        {/* Дальние силуэты тропического полога */}
        <svg
          viewBox="0 0 1440 760"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-60 660C80 510 210 430 390 400C270 500 180 600 110 730H-60V660Z"
            fill="#0B1D16"
          />
          <path
            d="M1500 620C1330 470 1180 395 995 375C1125 478 1225 588 1300 740H1500V620Z"
            fill="#0B1D16"
          />
          <path
            d="M120 -30C210 95 315 165 470 205C360 88 290 12 255 -30H120Z"
            fill="#10261D"
            fillOpacity="0.65"
          />
          <path
            d="M1340 -20C1230 115 1110 190 955 225C1070 105 1145 25 1185 -20H1340Z"
            fill="#10261D"
            fillOpacity="0.65"
          />
        </svg>

        {/* Деликатные вертикальные линии тропической росы */}
        <span
          className="animate-tropical-dew absolute left-[18%] top-[18%] h-14 w-px bg-gradient-to-b from-transparent via-plumage-botanical/35 to-transparent"
          style={{ animationDelay: "0.4s" }}
        />
        <span
          className="animate-tropical-dew absolute left-[76%] top-[14%] h-16 w-px bg-gradient-to-b from-transparent via-plumage-turquoise/30 to-transparent"
          style={{ animationDelay: "1.9s" }}
        />
        <span
          className="animate-tropical-dew hidden sm:block absolute left-[62%] top-[28%] h-12 w-px bg-gradient-to-b from-transparent via-plumage-botanical/25 to-transparent"
          style={{ animationDelay: "3.3s" }}
        />
      </div>

      {/* ====================================================================
          ВЕРХНЯЯ СТРОКА МЕТА-БЕЙДЖЕЙ (z-30)
         ==================================================================== */}
      <div className="relative z-30 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-5 sm:px-8 xl:px-14">
        <div className="glass-panel inline-flex items-center gap-2.5 rounded-full px-4 py-1.5">
          <span className="h-2 w-2 rounded-full bg-plumage-botanical shadow-[0_0_12px_#4ADE80]" />
          <span className="font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-ink-primary">
            {tHero("eyebrow")}
          </span>
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          <span className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] text-ink-secondary">
            <Sparkles className="h-3 w-3 text-plumage-coral" />
            <span>{tHero("badgeHandFed")}</span>
          </span>
          <span className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] text-ink-secondary">
            <CheckCircle2 className="h-3 w-3 text-plumage-botanical" />
            <span>{tHero("badgeOpenPrices")}</span>
          </span>
        </div>
      </div>

      {/* ====================================================================
          ЦЕНТРАЛЬНАЯ МНОГОСЛОЙНАЯ СЦЕНА: ТЕКСТ PARROVIBE ЗА ПОПУГАЕМ
         ==================================================================== */}
      <div className="relative my-4 flex flex-1 items-center justify-center py-4 sm:my-6 lg:my-2">
        {/* СЛОЙ 1 (задний, z-10): Огромное слово PARROVIBE позади попугая */}
        <div
          ref={wordmarkBackRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 z-10 flex select-none items-center justify-center px-2 will-change-transform"
        >
          <span className="editorial-hero-word w-full text-center text-[clamp(3.15rem,14.6vw,15.2rem)] bg-gradient-to-b from-[#F4F7F5] via-[#DCEAE2]/90 to-[#5E7569]/25 bg-clip-text text-transparent">
            PARROVIBE
          </span>
        </div>

        {/* СЛОЙ 2 (средний, z-20): Фокусный попугай ПЕРЕКРЫВАЮЩИЙ буквы заголовка */}
        <div
          ref={parrotSubjectRef}
          className="relative z-20 mx-auto flex flex-col items-center justify-center will-change-transform"
        >
          {/* Реальный прозрачный PNG вырез (появляется автоматически при загрузке /public/images/hero/hero-parrot.png) */}
          {!cutoutFailed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              ref={cutoutImgRef}
              src={HERO_CUTOUT_PATH}
              alt="ParroVibe Hero Parrot"
              fetchPriority="high"
              decoding="async"
              onLoad={() => setHasRealCutout(true)}
              onError={() => setCutoutFailed(true)}
              className={cn(
                "h-[270px] w-auto max-w-[86vw] object-contain drop-shadow-[0_36px_64px_rgba(0,0,0,0.88)] transition-opacity duration-500 sm:h-[350px] lg:h-[430px]",
                hasRealCutout
                  ? "opacity-100"
                  : "pointer-events-none absolute opacity-0"
              )}
            />
          ) : null}

          {/* Авторский многослойный силуэт Королевского Ара (пока PNG-вырез не загружен владельцем) */}
          {!hasRealCutout ? (
            <div className="group relative flex flex-col items-center">
              <svg
                viewBox="0 0 520 560"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="ParroVibe Scarlet & Turquoise Macaw Editorial Illustration"
                className="h-[265px] w-auto sm:h-[345px] lg:h-[425px] drop-shadow-[0_34px_56px_rgba(0,0,0,0.9)]"
              >
                <defs>
                  <linearGradient
                    id="araBodyCoral"
                    x1="185"
                    y1="72"
                    x2="310"
                    y2="375"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#FF664B" />
                    <stop offset="56%" stopColor="#FF4D2E" />
                    <stop offset="100%" stopColor="#B82314" />
                  </linearGradient>
                  <linearGradient
                    id="araWingEmerald"
                    x1="230"
                    y1="175"
                    x2="365"
                    y2="325"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#4ADE80" />
                    <stop offset="100%" stopColor="#0F5132" />
                  </linearGradient>
                  <linearGradient
                    id="araWingTurquoise"
                    x1="255"
                    y1="230"
                    x2="405"
                    y2="445"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#00C2FF" />
                    <stop offset="100%" stopColor="#084C78" />
                  </linearGradient>
                  <linearGradient
                    id="araTailRuby"
                    x1="275"
                    y1="355"
                    x2="335"
                    y2="548"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#FF4D2E" />
                    <stop offset="72%" stopColor="#C92A1D" />
                    <stop offset="100%" stopColor="#00C2FF" />
                  </linearGradient>
                  <linearGradient
                    id="jungleBranch"
                    x1="75"
                    y1="365"
                    x2="455"
                    y2="410"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#0B1D16" />
                    <stop offset="50%" stopColor="#1B3B2D" />
                    <stop offset="100%" stopColor="#081510" />
                  </linearGradient>
                </defs>

                {/* Длинные рулевые перья хвоста (уходят вниз поверх центральной линии) */}
                <path
                  d="M262 342L318 548C324 554 334 548 332 536L304 344H262Z"
                  fill="url(#araTailRuby)"
                />
                <path
                  d="M286 346L358 518C363 523 371 516 367 506L318 340L286 346Z"
                  fill="url(#araWingTurquoise)"
                />

                {/* Тропическая ветвь-присада */}
                <path
                  d="M68 396C156 368 258 364 446 394C456 396 458 410 445 412C264 388 164 390 74 416C62 419 58 400 68 396Z"
                  fill="url(#jungleBranch)"
                  stroke="#4ADE80"
                  strokeOpacity="0.26"
                  strokeWidth="1.5"
                />
                {/* Боковые листья на ветке */}
                <path
                  d="M118 394C96 364 62 352 38 358C56 382 84 396 118 394Z"
                  fill="#143829"
                  stroke="#4ADE80"
                  strokeOpacity="0.35"
                />
                <path
                  d="M412 396C434 368 466 360 488 368C468 390 442 400 412 396Z"
                  fill="#143829"
                  stroke="#4ADE80"
                  strokeOpacity="0.35"
                />

                {/* Основной корпус и грудь попугая Ара (плотный слой, перекрывающий буквы PARROVIBE!) */}
                <path
                  d="M196 114C196 76 227 48 265 48C302 48 326 76 326 114C326 142 344 176 356 226C369 278 352 344 304 368C252 384 198 350 186 294C174 238 196 164 196 114Z"
                  fill="url(#araBodyCoral)"
                />

                {/* Светлая лицевая маска Ара и выразительный глаз */}
                <path
                  d="M214 82C232 74 256 80 264 98C272 115 262 138 242 144C220 148 202 132 200 110C199 96 204 86 214 82Z"
                  fill="#F4F7F5"
                />
                {/* Тонкие перьевые линии на щеке Ара */}
                <path
                  d="M214 118C225 123 238 123 249 118M218 128C228 132 239 132 248 128"
                  stroke="#FF4D2E"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="230" cy="102" r="6.5" fill="#06110D" />
                <circle cx="228" cy="100" r="2.1" fill="#F4F7F5" />

                {/* Массивный скульптурный клюв Ара (светлое надклювье + обсидиановое подклювье) */}
                <path
                  d="M204 88C172 90 150 112 152 142C164 128 182 122 204 122V88Z"
                  fill="#EAEFE9"
                />
                <path
                  d="M204 121C184 121 170 128 166 144C180 152 198 150 212 140L204 121Z"
                  fill="#0A1913"
                />

                {/* Изумрудное плечо крыла (покровные перья) */}
                <path
                  d="M242 172C294 174 344 212 362 274C334 292 296 290 262 266C236 248 228 208 242 172Z"
                  fill="url(#araWingEmerald)"
                />

                {/* Бирюзово-сапфировые маховые перья крыла */}
                <path
                  d="M254 236C306 244 358 282 392 366C358 378 318 362 286 328C262 302 248 268 254 236Z"
                  fill="url(#araWingTurquoise)"
                />

                {/* Лапы на присаде */}
                <path
                  d="M236 364V386M246 366V388M278 364V386M288 364V387"
                  stroke="#9AB0A4"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              </svg>

              {/* Аккуратная подсказка слота для владельца (ненавязчивая полупрозрачная капсула) */}
              <span className="glass-deep -mt-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] tracking-wider text-ink-secondary opacity-85 transition-opacity group-hover:opacity-100">
                <span className="h-1.5 w-1.5 rounded-full bg-plumage-coral" />
                <span>{tHero("cutoutHint")}</span>
              </span>
            </div>
          ) : null}
        </div>

        {/* Тонкий контурный эхо-слой слова PARROVIBE поверх оперения (12% opacity для журнальной глубины) */}
        <div
          ref={wordmarkEchoRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 z-[25] flex select-none items-center justify-center px-2 will-change-transform"
        >
          <span
            className="editorial-hero-word w-full text-center text-[clamp(3.15rem,14.6vw,15.2rem)] text-transparent"
            style={{
              WebkitTextStroke: "1px rgba(244, 247, 245, 0.14)",
            }}
          >
            PARROVIBE
          </span>
        </div>

        {/* ==================================================================
            СЛОЙ 3 (передний план, z-30): Размытые 2D-листья и перья по краям
           ================================================================== */}
        <div
          ref={fgLeafLeftRef}
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 -top-6 z-30 hidden sm:block blur-[4px] opacity-75 will-change-transform lg:-left-6"
        >
          <svg
            width="190"
            height="210"
            viewBox="0 0 190 210"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 186C18 104 66 42 164 14C172 78 144 142 88 182C106 144 106 112 88 94C74 124 52 158 12 186Z"
              fill="#123828"
              stroke="#4ADE80"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        <div
          ref={fgFeatherRightRef}
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-2 z-30 hidden sm:block blur-[3.5px] opacity-80 will-change-transform lg:right-4"
        >
          <svg
            width="170"
            height="190"
            viewBox="0 0 170 190"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M148 22C94 42 46 92 24 162C78 148 126 104 148 22Z"
              fill="url(#fgFeatherGrad)"
            />
            <path
              d="M144 26L20 168"
              stroke="#F4F7F5"
              strokeOpacity="0.35"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient
                id="fgFeatherGrad"
                x1="148"
                y1="22"
                x2="24"
                y2="162"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FF4D2E" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#00C2FF" stopOpacity="0.45" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div
          ref={fgFrondBottomRef}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 right-[12%] z-30 hidden lg:block blur-[5px] opacity-60 will-change-transform"
        >
          <svg
            width="180"
            height="120"
            viewBox="0 0 180 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14 106C58 52 108 24 168 18C144 66 96 98 14 106Z"
              fill="#0F3022"
              stroke="#4ADE80"
              strokeOpacity="0.28"
            />
          </svg>
        </div>
      </div>

      {/* ====================================================================
          НИЖНИЙ ЖУРНАЛЬНЫЙ БЛОК ОФФЕРА, 2 CTA И ИНДИКАТОР 01 / 06 (z-30)
         ==================================================================== */}
      <div className="relative z-30 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-8 px-5 sm:px-8 lg:grid-cols-12 xl:px-14">
        <div className="lg:col-span-8 space-y-5">
          <RevealText
            as="h1"
            text={tHero("headline")}
            mode="words"
            className="font-display text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink-primary sm:text-3xl md:text-4xl lg:text-[2.65rem]"
          />

          <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base md:text-lg">
            {tHero("subheadline")}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <MagneticButton variant="primary" size="lg" href="/parrots">
              <span>{tHero("primaryCta")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              variant="glass"
              size="lg"
              externalHref={telegramHref}
            >
              <TelegramIcon className="h-4 w-4 text-plumage-coral" />
              <span>{tHero("secondaryCta")}</span>
            </MagneticButton>
          </div>
        </div>

        {/* Правый индикатор секции 01 / 06 и анимированный scroll-cue */}
        <div className="flex items-center justify-between border-t border-subtle pt-4 lg:col-span-4 lg:flex-col lg:items-end lg:justify-end lg:border-t-0 lg:pt-0">
          <div className="flex items-baseline gap-2 font-mono">
            <span className="text-lg font-semibold text-ink-primary">01</span>
            <span className="text-xs text-ink-muted">/ 06</span>
          </div>

          <div className="flex items-center gap-3 lg:mt-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-secondary">
              {tFraming("scrollDown")}
            </span>
            <span
              aria-hidden="true"
              className="relative h-10 w-[2px] overflow-hidden rounded-full bg-white/12"
            >
              <span className="animate-scroll-cue absolute inset-x-0 top-0 h-4 rounded-full bg-gradient-to-b from-plumage-coral to-plumage-botanical" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
