import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { remainingMs, shuffle, validateNames } from "../src/lib/play";
import { categories, featured, filterGames, games } from "../src/lib/registry";

test("the registry matches every numbered game in the product spec", () => {
  const brief = readFileSync(
    new URL("../docs/product-spec.md", import.meta.url),
    "utf8",
  );
  const list = Array.from(brief.matchAll(/^(\d+)\. ([^:\n]+): /gm), (m) => ({
    number: Number(m[1]),
    name: m[2],
  }));
  assert.equal(list.length, 80);
  assert.deepEqual(
    games.map(({ number, name }) => ({ number, name })),
    list,
  );
  assert.equal(new Set(games.map((g) => g.slug)).size, 80);
  assert.equal(featured.length, 8);
  for (const game of games) {
    assert.match(game.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(categories.includes(game.category));
    assert.ok(
      game.players[0] >= game.min && game.players[1] >= game.players[0],
    );
    assert.ok(game.rules.length > 0);
  }
});

test("directory combines normalized text, category, and recommended player range", () => {
  assert.equal(
    filterGames(games, "   nAmE fIvE ", "Word games", 4)[0]?.slug,
    "name-five",
  );
  assert.equal(filterGames(games, "name five", "Bluffing", 4).length, 0);
  assert.equal(filterGames(games, "word imposter", "", 2).length, 0);
  assert.equal(filterGames(games, "zzzzz", "", 0).length, 0);
  assert.equal(filterGames(games, "", "", 0).length, 80);
});

test("shuffle deals a permutation, leaves input intact, and can reach every three-card ordering", () => {
  const input = Object.freeze(["sky", "fern", "bell"]);
  const orders = new Set<string>();
  for (const first of [0, 0.4, 0.9])
    for (const second of [0, 0.9]) {
      const random = [first, second];
      const out = shuffle(input, () => random.shift()!);
      assert.deepEqual([...out].sort(), [...input].sort());
      orders.add(out.join("|"));
    }
  assert.equal(orders.size, 6);
  assert.deepEqual(input, ["sky", "fern", "bell"]);
});

test("deadline math compensates for a delayed or backgrounded tick", () => {
  assert.equal(remainingMs(5000, 1500), 3500);
  assert.equal(remainingMs(5000, 5000), 0);
  assert.equal(remainingMs(5000, 999999), 0);
});

test("player validation handles size bounds, blanks, length and equivalent names", () => {
  for (const names of [
    [],
    ["Player 1"],
    ["One", "two", "Three", "four"],
    ["  ", "a"],
    ["b".repeat(33), "a"],
    [" A ", "a"],
  ]) {
    assert.ok(validateNames(names, 2, 3));
  }
  assert.equal(validateNames(["<Player 1>", "R&amp;B", "💜"], 2, 3), "");
});
