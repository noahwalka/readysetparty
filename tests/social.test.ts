import test from "node:test";
import assert from "node:assert/strict";
import { banks } from "../src/packs/social/content";
import { games } from "../src/packs/social/registry";
import { nextCard, afterTurn } from "../src/packs/social/session";

test("all social games have the intended size, structured fields, unique cards and usable settings", () => {
  assert.equal(games.length, 24);
  assert.deepEqual(
    games.map((g) => g.number),
    [
      ...Array.from({ length: 12 }, (_, i) => i + 1),
      ...Array.from({ length: 12 }, (_, i) => i + 47),
    ],
  );
  for (const g of games) {
    const cards = banks[g.slug];
    assert.equal(
      cards.length,
      [1, 2, 3, 47].includes(g.number) ? 40 : 20,
      g.slug,
    );
    assert.equal(new Set(cards.map((c) => c.id)).size, cards.length);
    assert.equal(new Set(cards.map((c) => c.text)).size, cards.length);
    for (const c of cards) {
      assert.ok(c.text.trim() && c.parts.every((p) => p.trim()), g.slug);
      if ([1, 4, 9, 51].includes(g.number)) assert.equal(c.parts.length, 1);
      if (g.number === 8) assert.ok(c.parts.length >= 2 && c.parts.length <= 4);
      if (g.number === 10) assert.equal(c.parts.length, 3);
      if (g.number === 56) {
        assert.equal(c.parts.length, 2);
        assert.equal(c.parts[0].split(", ").length, 3);
        assert.ok(c.parts[1].includes("?"));
      }
    }
  }
  for (const [slug, groups, n] of [
    ["would-you-rather", ["Everyday", "Imaginary"], 20],
    ["truth-or-dare", ["Truth", "Dare"], 20],
    ["tongue-twister-showdown", ["Warm-up", "Tricky"], 10],
  ] as const)
    for (const group of groups)
      assert.equal(banks[slug].filter((c) => c.group === group).length, n);
});
test("switching filters retains consumed cards and exhaustion never silently repeats", () => {
  const deck = banks["would-you-rather"];
  const used = new Set<string>();
  for (const category of ["Everyday", "Imaginary", ""]) {
    let card = nextCard(deck, used, category);
    while (card) {
      assert.ok(!used.has(card.id));
      used.add(card.id);
      card = nextCard(deck, used, category);
    }
    assert.equal(nextCard(deck, used, category), undefined);
  }
  assert.equal(used.size, 40);
  assert.equal(afterTurn(2, ["A", "B", "C"]), 0);
});
