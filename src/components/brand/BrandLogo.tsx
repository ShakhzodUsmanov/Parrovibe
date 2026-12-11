import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showDescriptor?: boolean;
  descriptorText?: string;
  className?: string;
}

/**
 * Лаконичный логотип ParroVibe: плоский геометрический знак + спокойная текстовая марка в один тон.
 * Заменяется в одном месте при подключении финального векторного знака `/images/brand/logo.svg`.
 */
export function BrandLogo({
  size = "md",
  showDescriptor = false,
  descriptorText = "Ташкент",
  className,
}: BrandLogoProps) {
  const iconDimensions = {
    sm: "h-6 w-6",
    md: "h-7 w-7",
    lg: "h-8 w-8",
  }[size];

  const wordmarkSize = {
    sm: "text-[15px]",
    md: "text-[17px]",
    lg: "text-xl",
  }[size];

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={cn("shrink-0", iconDimensions)}
      >
        {/* Чистый плоский силуэт крыла и профиля попугая без градиентных плиток и свечений */}
        <path
          d="M6 25C6 15.6112 13.6112 8 23 8V13.5C16.6487 13.5 11.5 18.6487 11.5 25H6Z"
          fill="#9EB0A6"
        />
        <path
          d="M6 8H17C21.6944 8 25.5 11.8056 25.5 16.5C25.5 21.1944 21.6944 25 17 25H14.5V19.8H16.8C18.6225 19.8 20.1 18.3225 20.1 16.5C20.1 14.6775 18.6225 13.2 16.8 13.2H6V8Z"
          fill="#F4F7F5"
        />
        {/* Один теплый акцентный штрих — абрикосово-коралловый хохолок каика */}
        <circle cx="24.5" cy="8.5" r="2.5" fill="#FF6B35" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-medium tracking-[-0.02em] text-ink-primary",
            wordmarkSize
          )}
        >
          ParroVibe
        </span>
        {showDescriptor ? (
          <span className="mt-1 text-xs text-ink-muted">{descriptorText}</span>
        ) : null}
      </span>
    </span>
  );
}
