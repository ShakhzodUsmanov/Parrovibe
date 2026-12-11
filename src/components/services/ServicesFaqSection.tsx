"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { TelegramIcon } from "@/components/icons/SocialIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";
import { SERVICES_FAQ } from "@/data/services";
import {
  buildTelegramLink,
  getGeneralTelegramMessage,
} from "@/data/site.config";
import type { AppLocale } from "@/data/types";
import { cn } from "@/lib/utils";

/**
 * Короткий FAQ-аккордеон по грумингу, отелю-передержке и заказу корма (`/services`).
 */
export function ServicesFaqSection() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("servicesPage");
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number>(0);

  const telegramHref = buildTelegramLink(getGeneralTelegramMessage(locale));

  return (
    <section
      id="services-faq"
      className="mt-20 scroll-mt-32 border-t border-subtle pt-16 md:mt-28 md:pt-20"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4">
          <p className="editorial-eyebrow text-plumage-turquoise">
            {t("faqEyebrow")}
          </p>
          <RevealText
            as="h2"
            text={t("faqTitle")}
            mode="words"
            className="editorial-h2 text-ink-primary"
          />
          <div className="pt-2">
            <MagneticButton
              variant="primary"
              size="md"
              externalHref={telegramHref}
            >
              <TelegramIcon className="h-4 w-4" />
              <span>{t("faqDirectCta")}</span>
            </MagneticButton>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {SERVICES_FAQ.map((entry, idx) => {
            const isOpen = openIndex === idx;
            return (
              <article
                key={idx}
                className="bento-surface overflow-hidden rounded-3xl"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenIndex((prev) => (prev === idx ? -1 : idx))
                  }
                  className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-plumage-botanical">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-sm sm:text-base font-bold leading-snug text-ink-primary">
                      {entry.question[locale]}
                    </span>
                  </span>

                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-ink-secondary transition-transform duration-300",
                      isOpen && "rotate-180 text-plumage-botanical"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-subtle px-5 pb-6 pt-4 sm:px-6 text-sm leading-relaxed text-ink-secondary">
                        {entry.answer[locale]}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
