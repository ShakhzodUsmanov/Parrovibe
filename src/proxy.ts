import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * В Next.js 16 конвенция `proxy.ts` заменяет устаревший `middleware.ts` без deprecation-предупреждений.
 * Обрабатывает редирект `/` -> `/ru` и маршрутизацию локалей `/ru`, `/uz`, `/en`.
 */
export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
