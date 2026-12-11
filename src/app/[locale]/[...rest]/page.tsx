import { notFound } from "next/navigation";

/**
 * Перехватывает любые несуществующие маршруты внутри `/[locale]/...`
 * и передает их в локализованный `src/app/[locale]/not-found.tsx`.
 */
export default function LocalizedCatchAllNotFound() {
  notFound();
}
