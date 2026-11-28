import { games as social } from "@/packs/social/registry";
import { games as people } from "@/packs/people/registry";
import { games as words } from "@/packs/words/registry";
import { games as acting } from "@/packs/acting/registry";
import { games as privateGames } from "@/packs/private/registry";
import { games as quiz } from "@/packs/quiz/registry";
import type { Category, Game } from "./types";
import { ratings, type Rating } from "./ratings";
import { ratedSlugs as ratedSocial } from "@/packs/social/rating-support";
import { ratedSlugs as ratedPeople } from "@/packs/people/rating-support";
import { ratedSlugs as ratedWords } from "@/packs/words/rating-support";
import { ratedSlugs as ratedActing } from "@/packs/acting/rating-support";
import { ratedSlugs as ratedPrivate } from "@/packs/private/rating-support";
import { ratedSlugs as ratedQuiz } from "@/packs/quiz/rating-support";
import { ratedSlugs as ratedChoices } from "@/packs/social/choices-rating-support";
import { ratedSlugs as ratedCreative } from "@/packs/social/creative-rating-support";
import { variantRules } from "@/content/ratings/variants";
import { eventGames } from "@/lib/event-games";
import { ensembleGames } from "@/lib/ensemble-games";
const ratedGameSlugs = [
  ...Object.keys(variantRules),
  ...ensembleGames,
  ...eventGames,
  ...ratedChoices,
  ...ratedCreative,
  ...ratedQuiz,
  ...ratedSocial,
  ...ratedPeople,
  ...ratedWords,
  ...ratedActing,
  ...ratedPrivate,
];
// Each game's array is the source of truth for the picker and the deck API’s supported ratings.
const ratingsByGame: Record<string, readonly Rating[]> = Object.fromEntries(
  ratedGameSlugs.map((slug) => [slug, ratings]),
);
export const availableRatingsFor = (slug: string): readonly Rating[] =>
  ratingsByGame[slug] ?? [];
const packRegistries = {
  social,
  people,
  words,
  acting,
  private: privateGames,
  quiz,
};
export type Pack = keyof typeof packRegistries;
export interface RegisteredGame extends Game {
  pack: Pack;
  contentKey: string | null;
  availableRatings: readonly Rating[];
}
const procedural = new Set(["count-to-20", "two-truths-and-a-lie"]);
export const games: RegisteredGame[] = (Object.keys(packRegistries) as Pack[])
  .flatMap((pack) =>
    packRegistries[pack].map((game) => ({
      ...game,
      pack,
      contentKey:
        procedural.has(game.slug) && !availableRatingsFor(game.slug).length
          ? null
          : game.slug,
      availableRatings: availableRatingsFor(game.slug),
    })),
  )
  .sort((a, b) => a.number - b.number);
export const featuredNumbers = [1, 13, 2, 3, 35, 23, 24, 47];
export const featured = featuredNumbers.map((n) =>
  games.find((g) => g.number === n)!,
);
export const categories: Category[] = [
  "Conversation",
  "People",
  "Word games",
  "Acting",
  "Creative",
  "Bluffing",
  "Puzzles",
  "Group games",
];
export const categorySlug = (s: string) => s.toLowerCase().replaceAll(" ", "-");
export function filterGames(
  list: Game[],
  query: string,
  category: string,
  count: number,
) {
  const term = query.trim().toLowerCase();
  return list.filter(
    (g) =>
      (!category || g.category === category) &&
      (!count ||
        (count >= g.min && count >= g.players[0] && count <= g.players[1])) &&
      (!term ||
        [g.name, g.description, g.category, g.slug].some((x) =>
          x.toLowerCase().includes(term),
        )),
  );
}
