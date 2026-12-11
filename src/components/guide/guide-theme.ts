import type { MediaAccent } from "@/components/ui/MediaFrame";
import type { SpeciesGuide } from "@/data/species-guide";

export interface GuideAccentPalette {
  mediaAccent: MediaAccent;
  textClass: string;
  barClass: string;
  borderHoverClass: string;
  spotlightBorderClass: string;
  glowCss: string;
}

/**
 * Чистая утилита палитры вида (работает и в Server, и в Client компонентах).
 */
export function getGuideAccentPalette(
  accent: SpeciesGuide["themeAccent"]
): GuideAccentPalette {
  switch (accent) {
    case "coral":
      return {
        mediaAccent: "coral",
        textClass: "text-plumage-coral",
        barClass: "bg-plumage-coral",
        borderHoverClass: "hover:border-plumage-coral/50",
        spotlightBorderClass:
          "border-plumage-coral/55 bg-plumage-coral/[0.06]",
        glowCss:
          "radial-gradient(circle at 88% 0%, rgba(255, 77, 46, 0.16) 0%, rgba(16, 38, 29, 0) 62%)",
      };
    case "turquoise":
      return {
        mediaAccent: "turquoise",
        textClass: "text-plumage-turquoise",
        barClass: "bg-gradient-to-r from-plumage-coral to-plumage-turquoise",
        borderHoverClass: "hover:border-plumage-turquoise/50",
        spotlightBorderClass:
          "border-plumage-turquoise/55 bg-plumage-turquoise/[0.06]",
        glowCss:
          "radial-gradient(circle at 88% 0%, rgba(0, 194, 255, 0.17) 0%, rgba(16, 38, 29, 0) 62%)",
      };
    case "botanical":
    default:
      return {
        mediaAccent: "botanical",
        textClass: "text-plumage-botanical",
        barClass: "bg-plumage-botanical",
        borderHoverClass: "hover:border-plumage-botanical/50",
        spotlightBorderClass:
          "border-plumage-botanical/55 bg-plumage-botanical/[0.06]",
        glowCss:
          "radial-gradient(circle at 88% 0%, rgba(74, 222, 128, 0.16) 0%, rgba(16, 38, 29, 0) 62%)",
      };
  }
}
