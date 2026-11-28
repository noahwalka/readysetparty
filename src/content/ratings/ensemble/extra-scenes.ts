import type { Entry } from "@/lib/types";
import type { Rating } from "@/lib/ratings";

export function sceneCards(slug: string, tier: Rating, rows: string): Entry[] {
  return rows
    .trim()
    .split("\n")
    .map((row, i) => {
      const [text, emotion] = row.split("|");
      return {
        id: slug + "-extended-" + tier.toLowerCase() + "-" + (i + 1),
        text,
        ...(emotion ? { emotion } : {}),
      };
    });
}
