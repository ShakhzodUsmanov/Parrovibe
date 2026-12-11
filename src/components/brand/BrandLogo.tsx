import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showDescriptor?: boolean;
  descriptorText?: string;
  className?: string;
}

/**
 * Фирменный минималистичный логотип ParroVibe (временный геометрический знак + журнальная типографика).
 *
 * КАК ЗАМЕНИТЬ ПОЗЖЕ:
 * Когда появится финальный логотип бренда, замените `<svg>` внутри этого компонента
 * (или подключите `/images/brand/logo.svg`) — он автоматически обновится в Header, MobileMenu и Footer.
 */
export function BrandLogo({
  size = "md",
  showDescriptor = false,
  descriptorText = "TASHKENT",
  className,
}: BrandLogoProps) {
  const iconDimensions = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  }[size];

  const wordmarkSize = {
    sm: "text-base",
    md: "text-lg md:text-xl",
    lg: "text-xl md:text-2xl",
  }[size];

  return (
    <span className={cn("inline-flex items-center gap-3 select-none group", className)}>
      {/* Архитектурный геометрический знак: силуэт крыла/клюва Ара + ботаническая дуга + коралловая точка */}
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center rounded-xl border border-strong bg-jungle-card/90 shadow-inner transition-transform duration-300 ease-editorial group-hover:scale-[1.04]",
          iconDimensions
        )}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[68%] w-[68%]"
        >
          {/* Изумрудная ботаническая дуга пера */}
          <path
            d="M10 29C10 18.5066 18.5066 10 29 10V16.5C22.0964 16.5 16.5 22.0964 16.5 29H10Z"
            fill="#4ADE80"
            fillOpacity="0.88"
          />
          {/* Главная геометрическая дуга клюва/гребня */}
          <path
            d="M10 11H21.5C26.7467 11 31 15.2533 31 20.5C31 25.7467 26.7467 30 21.5 30H18.5V23.8H21.2C23.1882 23.8 24.8 22.1882 24.8 20.2C24.8 18.2118 23.1882 16.6 21.2 16.6H10V11Z"
            fill="#F4F7F5"
          />
          {/* Акцентная кораллово-алая точка оперения Ара */}
          <circle cx="28.5" cy="11.5" r="3.2" fill="#FF4D2E" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-bold uppercase tracking-[-0.035em] text-ink-primary",
            wordmarkSize
          )}
        >
          PARRO
          <span className="text-plumage-botanical transition-colors duration-300 group-hover:text-plumage-coral">
            VIBE
          </span>
        </span>
        {showDescriptor ? (
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            {descriptorText}
          </span>
        ) : null}
      </span>
    </span>
  );
}
