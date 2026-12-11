import { redirect } from "next/navigation";
import { routing } from "@/i18n/routing";

/**
 * Резервный редирект с корневого `/` на локаль по умолчанию (`/ru`),
 * если запрос обошел прокси.
 */
export default function RootRedirectPage() {
  redirect(`/${routing.defaultLocale}`);
}
