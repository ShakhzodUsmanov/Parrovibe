import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  buildTelegramLink,
  getGeneralTelegramMessage,
} from "@/data/site.config";
import type { AppLocale } from "@/data/types";

/**
 * Кастомная локализованная страница 404 в эстетике Dark Jungle Editorial.
 */
export default function LocaleNotFoundPage() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("notFound");
  const tCta = useTranslations("cta");

  const telegramHref = buildTelegramLink(getGeneralTelegramMessage(locale));

  return (
    <main className="relative flex min-h-[82dvh] items-center justify-center overflow-hidden px-5 pb-20 pt-28 sm:px-8">
      {/* Монументальная фоновая цифра 404 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center"
      >
        <span className="editorial-hero-word block text-[clamp(7rem,24vw,19rem)] bg-gradient-to-b from-plumage-botanical/[0.11] via-white/[0.05] to-transparent bg-clip-text text-transparent">
          {t("code")}
        </span>
      </div>

      <div className="bento-surface relative z-10 max-w-2xl w-full rounded-[2.25rem] p-8 text-center sm:p-12">
        <p className="editorial-eyebrow mb-3 text-plumage-coral">
          {t("code")} • PARROVIBE SANCTUARY
        </p>

        <h1 className="editorial-h2 mb-4 text-ink-primary">{t("title")}</h1>

        <p className="mx-auto mb-9 max-w-lg text-sm leading-relaxed text-ink-secondary sm:text-base">
          {t("description")}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <MagneticButton variant="primary" size="lg" href="/">
            <span>{t("backHome")}</span>
          </MagneticButton>

          <MagneticButton variant="botanical" size="lg" href="/parrots">
            <span>{tCta("exploreCatalog")}</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>

          <MagneticButton
            variant="glass"
            size="lg"
            externalHref={telegramHref}
          >
            <TelegramIcon className="h-4 w-4 text-plumage-coral" />
            <span>{tCta("writeTelegram")}</span>
          </MagneticButton>
        </div>
      </div>
    </main>
  );
}
