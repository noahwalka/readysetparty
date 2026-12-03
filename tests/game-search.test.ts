import assert from "node:assert/strict";
import test from "node:test";
import {
  hasUnsupportedCardCategory,
  parseGameSearch,
  searchGames,
  type GameSearchFilters,
} from "../src/lib/game-search";
import { games } from "../src/lib/registry";

const noFilters: GameSearchFilters = {
  text: "",
  category: "",
  players: 0,
  rating: "",
};

function search(query: string) {
  return searchGames(games, { ...noFilters, ...parseGameSearch(query) });
}

test("game name searches preserve title words and tolerate case, spacing, and punctuation", () => {
  for (const [query, slug] of [
    ["  Would   You Rather! ", "would-you-rather"],
    ["Would you", "would-you-rather"],
    ["Never—HAVE I, EvEr?", "never-have-i-ever"],
    ["never have i", "never-have-i-ever"],
    ["dont say yes or no", "dont-say-yes-or-no"],
    ["20 questions", "20-questions"],
    ["raised finger", "never-have-i-ever"],
  ]) {
    assert.equal(search(query)[0]?.slug, slug, query);
  }
});

test("an exact game title outranks partial and description matches", () => {
  const exact = games.find(({ slug }) => slug === "name-five")!;
  const partial = {
    ...exact,
    slug: "name-five-challenge",
    name: "Name Five Challenge",
  };
  const related = {
    ...exact,
    slug: "countdown-challenge",
    name: "Countdown Challenge",
    description: "Play a round of Name Five against the clock.",
  };
  const results = searchGames([related, partial, exact], {
    ...noFilters,
    text: "NAME FIVE",
  });
  assert.equal(results[0]?.slug, exact.slug);
  assert.deepEqual(
    new Set(results.map(({ slug }) => slug)),
    new Set([exact.slug, partial.slug, related.slug]),
  );
});

test("equivalent player count requests use the current category and player range metadata", () => {
  const expected = games.filter(
    ({ category, min, players: [low, high] }) =>
      category === "Word games" && Math.max(low, min) <= 5 && high >= 5,
  );
  assert.ok(expected.length > 1);
  for (const query of [
    "give me 5 player word games",
    "word games for 5 players",
    "show me word games for five people",
    "5-player Word games",
  ]) {
    const parsed = parseGameSearch(query);
    assert.equal(parsed.category, "Word games", query);
    assert.equal(parsed.players, 5, query);
    assert.equal(parsed.text, "", query);
    assert.deepEqual(search(query), expected, query);
  }
  assert.deepEqual(parseGameSearch("I need a game for five people."), {
    text: "",
    players: 5,
  });
});

test("explicit group size includes both bounds and excludes unverified ranges", () => {
  const game = games.find(({ slug }) => slug === "name-five")!;
  const [minimum, maximum] = game.players;
  const gamesWithUnknownRange = [
    game,
    { ...game, slug: "unknown-range", players: undefined },
  ];
  assert.deepEqual(
    searchGames(gamesWithUnknownRange, noFilters),
    gamesWithUnknownRange,
  );
  for (const players of [minimum, maximum]) {
    assert.deepEqual(searchGames(gamesWithUnknownRange, { ...noFilters, players }), [game]);
  }
  for (const players of [minimum - 1, maximum + 1]) {
    assert.deepEqual(searchGames(gamesWithUnknownRange, { ...noFilters, players }), []);
  }
});

test("category, size, rating, and remaining text narrow the same result set", () => {
  const expected = games.filter(
    ({ category, min, players: [low, high], availableRatings }) =>
      category === "Word games" &&
      Math.max(low, min) <= 5 &&
      high >= 5 &&
      availableRatings.includes("PG-13"),
  );
  assert.ok(expected.length > 1);
  assert.deepEqual(search("PG13 word games for five people"), expected);
  assert.deepEqual(search("PG-13 word games for 5 players"), expected);
  assert.deepEqual(
    search("word games for five people with a PG-13 rating"),
    expected,
  );
  assert.deepEqual(
    search("show me Name Five word games for five people rated PG-13").map(({ slug }) => slug),
    ["name-five"],
  );
});

test("rating markers apply only to complete words", () => {
  for (const rating of ["G", "PG", "PG-13", "R"] as const) {
    assert.equal(parseGameSearch(`${rating} games`).rating, rating);
  }
  assert.equal(
    parseGameSearch("upgraded guessing games with surprising rules").rating,
    undefined,
  );
  assert.deepEqual(
    search("R games"),
    games.filter(({ availableRatings }) => availableRatings.includes("R")),
  );
  assert.deepEqual(parseGameSearch("PG 13 players"), {
    text: "",
    players: 13,
    rating: "PG",
  });
});

test("an amount of games is different from a group size and Card games stays unsupported", () => {
  assert.deepEqual(parseGameSearch("show me 5 word games"), {
    text: "",
    category: "Word games",
  });
  const amount = parseGameSearch("give me 5 card games");
  assert.equal(amount.players, undefined);
  assert.equal(amount.category, undefined);
  assert.ok(hasUnsupportedCardCategory(amount.text));

  for (const query of [
    "give me 5 player card games",
    "card games for 5 players",
    "show me card games for five people",
    "5-player card games",
  ]) {
    const parsed = parseGameSearch(query);
    assert.equal(parsed.players, 5, query);
    assert.equal(parsed.category, undefined, query);
    assert.ok(hasUnsupportedCardCategory(parsed.text), query);
    assert.deepEqual(search(query), [], query);
  }
  assert.deepEqual(search("give me 5 card games"), []);
  assert.deepEqual(search("word games for 45 players"), []);
  assert.deepEqual(search("zzzz a completely unknown game"), []);
});
