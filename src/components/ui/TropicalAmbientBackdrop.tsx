import { cn } from "@/lib/utils";

interface TropicalAmbientBackdropProps {
  className?: string;
}

/**
 * Спокойный нейтральный фон страницы без цветных пятен и неоновых блобов,
 * чтобы весь цвет на экране принадлежал живым фотографиям птиц.
 */
export function TropicalAmbientBackdrop({
  className,
}: TropicalAmbientBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-0 overflow-hidden select-none bg-[#06110D]",
        className
      )}
    />
  );
}
