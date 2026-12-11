import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/**
 * Типизированные навигационные утилиты `next-intl`, автоматически сохраняющие префикс `/ru`, `/uz`, `/en`.
 */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
