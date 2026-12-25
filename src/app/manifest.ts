import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site.config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brand.name} — Питомник экзотических попугаев`,
    short_name: SITE_CONFIG.brand.name,
    description: SITE_CONFIG.brand.description.ru,
    start_url: "/ru",
    display: "standalone",
    background_color: "#06110D",
    theme_color: "#06110D",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
