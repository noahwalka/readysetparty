import "server-only";
import { games } from "@/lib/registry";
import { isRating, type PublicRating } from "@/lib/ratings";
import type { Entry } from "@/lib/types";
import { getAccount } from "@/lib/auth-server";
import { readAfterDark } from "./after-dark";
const originals = {
  social: () => import("@/packs/social/content"),
  people: () => import("@/packs/people/content"),
  words: () => import("@/packs/words/content"),
  acting: () => import("@/packs/acting/content"),
  private: () => import("@/packs/private/content"),
  quiz: () => import("@/packs/quiz/content"),
};
function reply(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      Vary: "Cookie",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
export async function serveDeck(slug: string, requested: string | null) {
  const game = games.find((g) => g.slug === slug);
  if (!game) return reply({ error: "Game not found." }, 404);
  if (!isRating(requested))
    return reply({ error: "Select a valid content rating." }, 400);
  if (
    game.availableRatings.length
      ? !game.availableRatings.includes(requested)
      : requested !== "G"
  )
    return reply({ error: "This rating is unavailable for this game." }, 400);
  let cards: Entry[];
  try {
    if (requested === "R") {
      const viewer = await getAccount();
      if (!viewer)
        return reply({ error: "Sign in to unlock After Dark." }, 401);
      if (!viewer.verified || !viewer.adult)
        return reply(
          {
            error:
              "Verify your email and confirm you are 18 or older in account settings.",
          },
          403,
        );
      cards = await readAfterDark(slug);
    } else if (game.availableRatings.length) {
      const { publicPacks } = await import("@/content/ratings/catalog");
      const decks: Record<string, Record<PublicRating, Entry[]>> = publicPacks[
        game.pack
      ];
      cards = decks[slug][requested];
    } else {
      const { banks } = await originals[game.pack]();
      cards = banks[slug] ?? [];
    }
    if (game.availableRatings.length && !cards.length)
      throw Error("Deck unavailable");
    return reply({
      gameId: slug,
      rating: requested,
      cards: cards.map((c) => ({
        ...c,
        gameId: slug,
        rating: requested,
        category: typeof c.category === "string" ? c.category : game.category,
      })),
    });
  } catch {
    return reply(
      {
        error:
          "This deck is unavailable right now. Try another rating or try again later.",
      },
      503,
    );
  }
}
