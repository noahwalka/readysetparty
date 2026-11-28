import { isDeepStrictEqual } from "node:util";
import { expect, test, type APIResponse } from "@playwright/test";
import { packBanks } from "../scripts/content-audit";
import { readAfterDarkDecks } from "../scripts/ratings-audit";
import { publicPacks } from "../src/content/ratings/catalog";
import { games } from "../src/lib/registry";
import { ratings } from "../src/lib/ratings";
import type { Entry } from "../src/lib/types";

const afterDark = readAfterDarkDecks();

async function expectUnavailable(response: APIResponse, status: number) {
  expect(response.status()).toBe(status);
  expect(response.headers()["cache-control"]).toMatch(/no-store/);
  expect(await response.json()).toEqual({ error: expect.any(String) });
  await response.dispose();
}

for (const pack of new Set(games.map((game) => game.pack))) {
  test(`anonymous deck requests return only the selected tier in the ${pack} pack`, async ({
    request,
  }) => {
    for (const game of games.filter((game) => game.pack === pack)) {
      let cardCount = 0;
      const cardIds = new Set<string>();
      const sourceIds = new Set<string>();
      for (const rating of ratings) {
        const url = `/api/decks/${game.slug}?rating=${rating}`;
        const response = await request.get(url);
        const supported = game.availableRatings.length
          ? game.availableRatings.includes(rating)
          : rating === "G";
        if (!supported) {
          await expectUnavailable(response, 400);
          continue;
        }
        expect(response.status(), url).toBe(200);
        expect(response.headers()["cache-control"]).toMatch(/no-store/);
        expect(response.headers()["set-cookie"]).toBeUndefined();
        const payload = await response.json();
        expect(Object.keys(payload).sort()).toEqual(["cards", "gameId", "rating"]);
        expect(payload.gameId).toBe(game.slug);
        expect(payload.rating).toBe(rating);

        const bank = !game.availableRatings.length
          ? packBanks[pack][game.slug] ?? []
          : rating === "R"
            ? afterDark[game.slug]
            : publicPacks[pack][game.slug][rating];
        const cards: Entry[] = payload.cards;
        expect(Array.isArray(cards), url).toBe(true);
        expect(cards.length, url).toBe(bank.length);
        const expected = new Map(bank.map((card) => [
          card.id,
          {
            // JSON omits optional properties whose source value is undefined.
            ...Object.fromEntries(Object.entries(card).filter(([, value]) => value !== undefined)),
            gameId: game.slug,
            rating,
            category: typeof card.category === "string" ? card.category : game.category,
          },
        ]));
        const actual = new Map(cards.map((card) => [card.id, card]));
        expect(isDeepStrictEqual(actual, expected), url).toBe(true);
        cardCount += cards.length;
        for (const card of cards) {
          const sourceId = typeof card.sourceId === "string" ? card.sourceId : card.id;
          cardIds.add(card.id);
          sourceIds.add(sourceId);
        }
        await response.dispose();
      }
      expect(cardIds.size, game.slug).toBe(cardCount);
      expect(sourceIds.size, game.slug).toBe(cardCount);
    }
  });
}

test("ambiguous, missing and invalid selectors never deliver cards", async ({ request }) => {
  const invalidQueries = [
    "",
    "?rating=",
    "?rating=other",
    "?rating=G&rating=R",
    "?rating=R&rating=G",
    "?rating=R&rating=R",
  ];
  for (const slug of ["charades", "party-trivia"]) {
    for (const query of invalidQueries) {
      await expectUnavailable(await request.get(`/api/decks/${slug}${query}`), 400);
    }
  }
  await expectUnavailable(await request.get("/api/decks/no-such-game?rating=R"), 404);
});
