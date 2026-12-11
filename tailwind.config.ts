import type { Config } from "tailwindcss";

/**
 * Дизайн-система ParroVibe — «DARK JUNGLE EDITORIAL».
 * СТРОГО БЕЗ ЗОЛОТА (#D4AF37 / #FFD700) и шаблонных фиолетовых градиентов.
 * Палитра основана на глубоких оттенках ночных влажных джунглей и природном оперении Ара, Жако и Какаду.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        jungle: {
          canvas: "var(--bg-canvas)",
          surface: "var(--bg-surface)",
          card: "var(--bg-card)",
          hover: "var(--bg-card-hover)",
          light: "var(--bg-editorial-light)",
          ink: "var(--text-editorial-dark)",
        },
        ink: {
          primary: "var(--text-primary)",
          secondary: "var(--text-secondary)",
          muted: "var(--text-muted)",
          dark: "var(--text-editorial-dark)",
        },
        plumage: {
          coral: "var(--accent-coral)",
          "coral-hover": "var(--accent-coral-hover)",
          botanical: "var(--accent-botanical)",
          lime: "var(--accent-lime)",
          turquoise: "var(--accent-turquoise)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderColor: {
        subtle: "var(--border-subtle)",
        strong: "var(--border-strong)",
        coral: "var(--border-accent)",
      },
      boxShadow: {
        bento: "0 24px 64px -24px rgba(0, 0, 0, 0.72), inset 0 1px 0 0 rgba(180, 230, 200, 0.08)",
        "coral-glow": "0 16px 40px -12px rgba(255, 77, 46, 0.42)",
        "botanical-glow": "0 16px 40px -14px rgba(74, 222, 128, 0.25)",
      },
      backgroundImage: {
        "jungle-radial":
          "radial-gradient(circle at 50% 0%, rgba(20, 62, 46, 0.42) 0%, rgba(6, 17, 13, 0) 68%)",
        "canopy-mist":
          "linear-gradient(180deg, rgba(6, 17, 13, 0) 0%, rgba(6, 17, 13, 0.86) 75%, #06110D 100%)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
