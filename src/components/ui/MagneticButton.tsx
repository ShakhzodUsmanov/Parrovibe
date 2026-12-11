"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  useRef,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export type MagneticButtonVariant = "primary" | "botanical" | "glass";
export type MagneticButtonSize = "sm" | "md" | "lg";

interface MagneticButtonBaseProps {
  children: ReactNode;
  variant?: MagneticButtonVariant;
  size?: MagneticButtonSize;
  /** Сила магнитного притяжения (0 — отключено, по умолчанию 0.26) */
  magneticStrength?: number;
  className?: string;
  /** Внутренний локализованный маршрут Next.js (`/parrots`, `/services` и т.д.) */
  href?: string;
  /** Внешняя ссылка (`https://t.me/...`, `tel:+998...`, `https://instagram.com/...`) */
  externalHref?: string;
  target?: "_blank" | "_self";
  ariaLabel?: string;
}

type MagneticButtonProps = MagneticButtonBaseProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof MagneticButtonBaseProps | "children"
  >;

const VARIANT_STYLES: Record<MagneticButtonVariant, string> = {
  primary:
    "bg-plumage-coral text-ink-primary border border-plumage-coral/60 shadow-coral-glow hover:bg-plumage-coral-hover",
  botanical:
    "bg-[#103022]/90 text-plumage-botanical border border-plumage-botanical/35 shadow-botanical-glow hover:bg-plumage-botanical hover:text-[#06110D]",
  glass:
    "glass-panel text-ink-primary hover:border-strong hover:bg-jungle-hover/85",
};

const SIZE_STYLES: Record<MagneticButtonSize, string> = {
  sm: "px-4 py-2 text-xs gap-2",
  md: "px-6 py-3.5 text-sm gap-2.5",
  lg: "px-8 py-4 text-sm md:text-base gap-3",
};

/**
 * Фирменная 2D-магнитная кнопка ParroVibe.
 * На desktop мягко следует за курсором на пружине Framer Motion,
 * на тач-устройствах и при `prefers-reduced-motion` работает без лишнего смещения.
 */
export function MagneticButton({
  children,
  variant = "primary",
  size = "md",
  magneticStrength = 0.26,
  className,
  href,
  externalHref,
  target,
  ariaLabel,
  type = "button",
  onClick,
  disabled,
  ...restButtonProps
}: MagneticButtonProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const innerRawX = useMotionValue(0);
  const innerRawY = useMotionValue(0);

  const springConfig = { stiffness: 240, damping: 19, mass: 0.35 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);
  const innerX = useSpring(innerRawX, springConfig);
  const innerY = useSpring(innerRawY, springConfig);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || disabled || magneticStrength <= 0) {
      return;
    }
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = Math.max(
      -14,
      Math.min(14, (event.clientX - centerX) * magneticStrength)
    );
    const deltaY = Math.max(
      -10,
      Math.min(10, (event.clientY - centerY) * magneticStrength)
    );

    rawX.set(deltaX);
    rawY.set(deltaY);
    innerRawX.set(deltaX * 0.38);
    innerRawY.set(deltaY * 0.38);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    innerRawX.set(0);
    innerRawY.set(0);
  };

  const sharedClasses = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium tracking-tight transition-colors duration-300 ease-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plumage-botanical focus-visible:ring-offset-2 focus-visible:ring-offset-jungle-canvas disabled:pointer-events-none disabled:opacity-50",
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className
  );

  const innerContent = (
    <>
      {/* Мягкий световой блик при наведении (чистый 2D transform/opacity) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/14 to-transparent transition-transform duration-700 ease-editorial group-hover:translate-x-full"
      />
      <motion.span
        style={prefersReducedMotion ? undefined : { x: innerX, y: innerY }}
        className="relative z-10 inline-flex items-center gap-[inherit]"
      >
        {children}
      </motion.span>
    </>
  );

  return (
    <motion.div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion ? undefined : { x, y }}
      className="inline-flex"
    >
      {href ? (
        <Link href={href} aria-label={ariaLabel} className={sharedClasses}>
          {innerContent}
        </Link>
      ) : externalHref ? (
        <a
          href={externalHref}
          target={
            target ??
            (externalHref.startsWith("http") ? "_blank" : undefined)
          }
          rel={
            (target ?? (externalHref.startsWith("http") ? "_blank" : undefined)) ===
            "_blank"
              ? "noopener noreferrer"
              : undefined
          }
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={sharedClasses}
          {...restButtonProps}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
