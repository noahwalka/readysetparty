import test from "node:test";
import assert from "node:assert/strict";
import { banks } from "../src/packs/acting/content";
import { games } from "../src/packs/acting/registry";

test("all acting and paper games map to complete, unique cards", () => {
  assert.deepEqual(
    games.map((game) => game.number),
    [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 76, 77, 78],
  );
  assert.deepEqual(Object.keys(banks).sort(), games.map((g) => g.slug).sort());
  const ids = new Set<string>();
  for (const game of games) {
    const cards = banks[game.slug];
    assert.ok(cards.length >= (game.number === 35 ? 40 : 20), game.slug);
    assert.equal(new Set(cards.map((card) => card.text)).size, cards.length);
    for (const card of cards) {
      assert.ok(card.text.trim().length >= 2);
      assert.ok(!ids.has(card.id));
      ids.add(card.id);
    }
  }
});

test("every structured card has its full set of clues", () => {
  for (const card of banks["forbidden-clues"]) {
    assert.equal(card.forbidden?.length, 3);
    assert.equal(
      new Set(
        [card.text, ...card.forbidden!].map((s) => s.trim().toLowerCase()),
      ).size,
      4,
    );
  }
  for (const card of banks["emotion-switch"]) assert.ok(card.emotion?.trim());
  for (const card of banks["back-to-back-drawing"]) {
    assert.ok(card.design && card.design.length >= 2);
    for (const [shape, x, y, r] of card.design!) {
      const dx = shape === "line" ? 0 : r;
      const dy = shape === "bar" ? 0 : r;
      assert.ok(
        r > 0 && x - dx >= 0 && x + dx <= 100 && y - dy >= 0 && y + dy <= 100,
      );
    }
  }
  assert.equal(
    new Set(banks["back-to-back-drawing"].map((c) => JSON.stringify(c.design)))
      .size,
    20,
  );
  assert.deepEqual(
    games.filter((g) => g.equipment === "Paper and pens").map((g) => g.number),
    [77, 78],
  );
});
