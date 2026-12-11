import { cn } from "@/lib/utils";

interface TropicalAmbientBackdropProps {
  className?: string;
}

/**
 * Легкий атмосферный 2D-фон «Dark Jungle»:
 * - Мягкие радиальные изумрудные и бирюзовые свечения под пологом леса.
 * - Силуэты тропических листьев монстеры и пальмовой ветви по краям экрана.
 * Чистый CSS + статический SVG: 0% нагрузки на CPU и основной поток анимаций.
 */
export function TropicalAmbientBackdrop({
  className,
}: TropicalAmbientBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-0 overflow-hidden select-none",
        className
      )}
    >
      {/* Верхнее изумрудное свечение полога джунглей */}
      <div
        className="absolute -top-44 left-1/2 h-[34rem] w-[62rem] -translate-x-1/2 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(22, 74, 53, 0.42) 0%, rgba(11, 29, 22, 0.14) 52%, rgba(6, 17, 13, 0) 76%)",
        }}
      />

      {/* Мягкий боковой отсвет бирюзового крыла Ара */}
      <div
        className="absolute top-[38%] -right-48 h-[28rem] w-[28rem] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 194, 255, 0.18) 0%, rgba(6, 17, 13, 0) 72%)",
        }}
      />

      {/* Нижнее теплое ботаническое свечение слева */}
      <div
        className="absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(74, 222, 128, 0.14) 0%, rgba(6, 17, 13, 0) 70%)",
        }}
      />

      {/* Силуэт листа тропической монстеры слева вверху (тонкий контур) */}
      <svg
        viewBox="0 0 420 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden md:block absolute -left-24 top-20 h-[28rem] w-[23rem] opacity-[0.055]"
      >
        <path
          d="M36 472C24 316 108 158 286 58C318 172 288 292 214 378C244 310 246 250 220 212C198 266 178 326 146 392C168 322 164 268 134 236C116 298 88 378 36 472Z"
          fill="#4ADE80"
        />
        <path
          d="M42 468C114 334 188 206 284 62"
          stroke="#9AB0A4"
          strokeWidth="2"
        />
      </svg>

      {/* Силуэт пальмовой ветви справа внизу */}
      <svg
        viewBox="0 0 420 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden md:block absolute -right-20 bottom-10 h-[26rem] w-[24rem] opacity-[0.05]"
      >
        <path
          d="M392 424C308 332 210 238 82 146M392 424C358 310 308 214 236 132M392 424C284 368 188 318 102 276M392 424C338 280 264 170 166 84"
          stroke="#4ADE80"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M388 420C284 260 198 154 78 96C156 218 248 326 388 420Z"
          fill="#4ADE80"
        />
      </svg>
    </div>
  );
}
