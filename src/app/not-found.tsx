import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { SITE_CONFIG } from "@/data/site.config";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

/**
 * Глобальная страница 404 вне сегмента `[locale]` в стиле Dark Jungle Editorial.
 */
export default function GlobalNotFound() {
  return (
    <html lang="ru" className={fontVariables}>
      <body className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-jungle-canvas px-6 text-ink-primary font-sans antialiased">
        <div className="jungle-grain-overlay" aria-hidden="true" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center"
        >
          <span className="editorial-hero-word block text-[clamp(7rem,24vw,19rem)] bg-gradient-to-b from-plumage-botanical/[0.11] via-white/[0.05] to-transparent bg-clip-text text-transparent">
            404
          </span>
        </div>

        <main className="bento-surface relative z-10 max-w-xl w-full rounded-[2.25rem] p-8 text-center sm:p-12 space-y-6">
          <div className="flex justify-center">
            <BrandLogo size="md" />
          </div>

          <div className="space-y-3">
            <p className="editorial-eyebrow text-plumage-coral">
              404 • PARROVIBE.UZ
            </p>
            <h1 className="editorial-h2">Тропическая тропа не найдена</h1>
            <p className="text-sm sm:text-base leading-relaxed text-ink-secondary">
              Запрошенная страница отсутствует или была перемещена. Перейдите на главную витрину питомника ParroVibe.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/ru"
              className="inline-flex items-center justify-center rounded-full bg-plumage-coral px-7 py-3.5 text-sm font-semibold text-ink-primary shadow-coral-glow transition-colors hover:bg-plumage-coral-hover"
            >
              Вернуться на главную
            </Link>

            <a
              href={SITE_CONFIG.contacts.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium text-ink-primary transition-colors hover:border-strong"
            >
              Telegram {SITE_CONFIG.contacts.telegramHandle}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
