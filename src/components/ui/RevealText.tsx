"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type RevealTag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

interface RevealTextProps {
  /** Текст для кинематографичного появления (поддерживает переносы строк `\n`) */
  text: string;
  /** Семантический HTML-тег заголовка или абзаца */
  as?: RevealTag;
  /** Режим разбиения: по словам (`words`) или по строкам (`lines`) */
  mode?: "words" | "lines";
  /** Начальная задержка перед стартом анимации (в секундах) */
  delay?: number;
  /** Шаг задержки между словами или строками (в секундах) */
  stagger?: number;
  /** Запускать анимацию один раз при первом появлении в области видимости */
  once?: boolean;
  className?: string;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Кинематографичное раскрытие журнальных заголовков и лидов из-под маски
 * по словам или строкам при попадании во viewport (GPU `transform` + `opacity`).
 * Запас `pb-[0.14em] -mb-[0.14em]` сохраняет выносные элементы букв (`р`, `у`, `д`, `щ`, `g`, `q`).
 */
export function RevealText({
  text,
  as: Tag = "h2",
  mode = "words",
  delay = 0,
  stagger,
  once = true,
  className,
}: RevealTextProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const segments =
    mode === "lines"
      ? text.split("\n").filter((line) => line.length > 0)
      : text.trim().split(/\s+/);

  const stepStagger = stagger ?? (mode === "lines" ? 0.09 : 0.032);

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: stepStagger,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      y: "112%",
      opacity: 0,
    },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.72,
        ease: EDITORIAL_EASE,
      },
    },
  };

  return (
    <Tag className={cn("relative", className)} aria-label={text}>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: "-8% 0px" }}
        aria-hidden="true"
        className={cn(
          mode === "lines" ? "flex flex-col" : "inline"
        )}
      >
        {segments.map((segment, index) => (
          <span
            key={`${segment}-${index}`}
            className={cn(
              "overflow-hidden pb-[0.14em] -mb-[0.14em]",
              mode === "lines"
                ? "block"
                : "inline-block align-bottom mr-[0.27em] last:mr-0"
            )}
          >
            <motion.span
              variants={itemVariants}
              className="inline-block will-change-transform"
            >
              {segment}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
