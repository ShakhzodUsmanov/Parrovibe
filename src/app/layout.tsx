import type { ReactNode } from "react";
import "./globals.css";

/**
 * Прозрачный корневой layout: теги `<html lang={locale}>` и `<body>` рендерятся
 * внутри `src/app/[locale]/layout.tsx` (и в `src/app/not-found.tsx` для нелокализованных 404).
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
