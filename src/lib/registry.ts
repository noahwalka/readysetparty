import { games as social } from "@/packs/social/registry";
import { games as people } from "@/packs/people/registry";
import { games as words } from "@/packs/words/registry";
import { games as acting } from "@/packs/acting/registry";
import { games as privateGames } from "@/packs/private/registry";
import { games as quiz } from "@/packs/quiz/registry";
import type { Category, Game } from "./types";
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
}
const procedural = new Set(["count-to-20", "two-truths-and-a-lie"]);
export const games: RegisteredGame[] = (Object.keys(packRegistries) as Pack[])
  .flatMap((pack) =>
    packRegistries[pack].map((game) => ({
      ...game,
      pack,
      contentKey: procedural.has(game.slug) ? null : game.slug,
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
