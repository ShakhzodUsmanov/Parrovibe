"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "@/i18n/navigation";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  /** Активный инстанс Lenis (равен `null` на сервере или при включенном `prefers-reduced-motion`) */
  lenis: Lenis | null;
  /** Системный флаг уменьшения движения */
  prefersReducedMotion: boolean;
  /** Плавный или мгновенный скролл к верху страницы */
  scrollToTop: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
  prefersReducedMotion: false,
  scrollToTop: () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  },
});

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Глобальный провайдер инерционного 2D-скролла Lenis,
 * синхронизированный с `gsap.ticker` и `ScrollTrigger` (60 FPS, без лагов).
 * Полностью уважает системную настройку `prefers-reduced-motion: reduce`.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const setupScroll = () => {
      const reduced = mediaQuery.matches;
      setPrefersReducedMotion(reduced);

      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
        setLenis(null);
      }

      if (reduced) {
        ScrollTrigger.refresh();
        return undefined;
      }

      const instance = new Lenis({
        lerp: 0.095,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        autoRaf: false,
        anchors: true,
        autoToggle: true,
        allowNestedScroll: true,
      });

      lenisRef.current = instance;
      setLenis(instance);

      const handleLenisScroll = () => {
        ScrollTrigger.update();
      };

      const tickerCallback = (timeInSeconds: number) => {
        instance.raf(timeInSeconds * 1000);
      };

      instance.on("scroll", handleLenisScroll);
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);

      ScrollTrigger.refresh();

      return () => {
        gsap.ticker.remove(tickerCallback);
        instance.off("scroll", handleLenisScroll);
        instance.destroy();
        if (lenisRef.current === instance) {
          lenisRef.current = null;
        }
      };
    };

    let cleanupInstance = setupScroll();

    const handlePreferenceChange = () => {
      if (cleanupInstance) {
        cleanupInstance();
      }
      cleanupInstance = setupScroll();
    };

    mediaQuery.addEventListener("change", handlePreferenceChange);

    return () => {
      mediaQuery.removeEventListener("change", handlePreferenceChange);
      if (cleanupInstance) {
        cleanupInstance();
      }
    };
  }, []);

  // Сброс позиции скролла и обновление триггеров при переходе между страницами
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    } else if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(refreshTimer);
    };
  }, [pathname]);

  const contextValue = useMemo<SmoothScrollContextValue>(
    () => ({
      lenis,
      prefersReducedMotion,
      scrollToTop: () => {
        if (lenis) {
          lenis.scrollTo(0, { duration: 1.15 });
        } else if (typeof window !== "undefined") {
          window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth",
          });
        }
      },
    }),
    [lenis, prefersReducedMotion]
  );

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
