import type { SocialCard } from "@/packs/social/content";
import type { Rating } from "@/lib/ratings";

// Each line is independently authored. Pipes separate options on a single card.
export function choiceCards(
  slug: string,
  rating: Rating,
  lines: string,
): SocialCard[] {
  return lines
    .trim()
    .split("\n")
    .map((line, index) => {
      const [text, ...parts] = line
        .trim()
        .split("|")
        .map((option) => option.trim());
      return {
        id: `${slug}-${rating.toLowerCase()}-choice-${index + 1}`,
        text,
        parts,
      };
    });
}
