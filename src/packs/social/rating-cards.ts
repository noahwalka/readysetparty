import type { Rating } from "@/lib/ratings";
import type { SocialCard } from "./content";

export interface SocialBlock {
  game: string;
  rating: Rating;
  group?: string;
  lines: string;
}

export function socialCards(block: SocialBlock): SocialCard[] {
  const { game, rating, group, lines } = block;
  const prefix = [game, rating.toLowerCase(), group?.toLowerCase()]
    .filter(Boolean)
    .join("-");
  return lines
    .trim()
    .split("\n")
    .map((line, i) => {
      const [text, ...parts] = line.split("|");
      return { id: `${prefix}-${i + 1}`, text, parts, ...(group && { group }) };
    });
}
