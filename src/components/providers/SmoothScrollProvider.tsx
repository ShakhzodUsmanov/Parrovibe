"use client";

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

interface SmoothScrollContextValue {
  /** Активный инстанс Lenis (равен `null` на сервере, touch-экранах или при `prefers-reduced-motion`) */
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
 * Облегченный провайдер инерционного скролла Lenis без тяжелой связки GSAP/ScrollTrigger:
 * - Не грузит CPU постоянным внешним RAF-тикером в простое (`autoRaf: true` засыпает сам).
 * - Активируется только на устройствах с точным указателем (`pointer: fine`) после первой отрисовки кадра,
 *   оставляя мобильным экранам мгновенный нативный инерционный touch-скролл браузера.
 * - Полностью уважает системную настройку `prefers-reduced-motion: reduce`.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] =
    useState<boolean>(false);
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const finePointerQuery = window.matchMedia("(pointer: fine)");
    let initRafId: number | null = null;

    const destroyInstance = () => {
      if (initRafId !== null) {
        window.cancelAnimationFrame(initRafId);
        initRafId = null;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
        setLenis(null);
      }
    };

    const setupScroll = () => {
      const reduced = reducedMotionQuery.matches;
      setPrefersReducedMotion(reduced);
      destroyInstance();

      // На мобильных/планшетах (touch) и при reduced-motion используем 100% нативный скролл без лишнего JS
      if (reduced || !finePointerQuery.matches) {
        return;
      }

      // Откладываем инициализацию Lenis на следующий кадр после первого рендера (улучшает FCP/LCP и TBT)
      initRafId = window.requestAnimationFrame(() => {
        const instance = new Lenis({
          lerp: 0.1,
          smoothWheel: true,
          wheelMultiplier: 0.95,
          autoRaf: true,
          anchors: true,
          autoToggle: true,
          allowNestedScroll: true,
        });

        lenisRef.current = instance;
        setLenis(instance);
      });
    };

    setupScroll();

    reducedMotionQuery.addEventListener("change", setupScroll);
    finePointerQuery.addEventListener("change", setupScroll);

    return () => {
      reducedMotionQuery.removeEventListener("change", setupScroll);
      finePointerQuery.removeEventListener("change", setupScroll);
      destroyInstance();
    };
  }, []);

  // Мгновенный сброс позиции скролла при переходе между маршрутами
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    } else if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [pathname]);

  const contextValue = useMemo<SmoothScrollContextValue>(
    () => ({
      lenis,
      prefersReducedMotion,
      scrollToTop: () => {
        if (lenis) {
          lenis.scrollTo(0, { duration: 1.0 });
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
