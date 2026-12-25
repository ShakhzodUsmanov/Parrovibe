"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

declare global {
  interface Window {
    ym?: (id: number, action: string, target?: string) => void;
  }
}

const YANDEX_METRIKA_ID = Number(process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID || 0);

function reachYandexGoal(goal: string) {
  if (YANDEX_METRIKA_ID > 0 && typeof window.ym === "function") {
    window.ym(YANDEX_METRIKA_ID, "reachGoal", goal);
  }
}

/**
 * Легкий глобальный трекер конверсий (делегирование кликов, 0 лишних ререндеров):
 * автоматически фиксирует переходы в Telegram, звонки, Instagram и построение маршрута на карте
 * в Vercel Analytics и (при подключении ID) в целях Яндекс.Метрики.
 */
export function ConversionTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) {
        return;
      }

      const href = anchor.getAttribute("href") ?? "";
      const path = window.location.pathname;

      if (href.includes("t.me/")) {
        track("telegram_click", { path });
        reachYandexGoal("telegram_click");
      } else if (href.startsWith("tel:")) {
        track("phone_click", { path });
        reachYandexGoal("phone_click");
      } else if (href.includes("instagram.com/")) {
        track("instagram_click", { path });
        reachYandexGoal("instagram_click");
      } else if (href.includes("yandex.uz/maps") || href.includes("google.com/maps")) {
        const provider = href.includes("yandex") ? "yandex" : "google";
        track("map_directions_click", { provider, path });
        reachYandexGoal("map_directions_click");
      }
    };

    document.addEventListener("click", handleClick, { passive: true });
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}
