import test from "node:test";
import assert from "node:assert/strict";
import { banks } from "../src/packs/people/content";
import { games } from "../src/packs/people/registry";
import { scoreVote, parseCount } from "../src/packs/people/scoring";

test("people pack has complete, distinct cards and structured options", () => {
  assert.deepEqual(
    games.map((g) => g.number),
    Array.from({ length: 10 }, (_, i) => i + 13),
  );
  const cards = Object.values(banks).flat();
  assert.equal(cards.length, 220);
  assert.equal(new Set(cards.map((c) => c.id)).size, cards.length);
  assert.equal(new Set(cards.map((c) => c.text)).size, cards.length);
  for (const game of games) {
    const bank = banks[game.slug];
    assert.equal(bank.length, game.number === 13 ? 40 : 20);
    const n = ["voting"].includes(game.engine)
      ? 2
      : ["private-ranking", "crew"].includes(game.engine)
        ? 3
        : 0;
    for (const card of bank) {
      assert.ok(card.text.trim());
      assert.equal(card.options?.length ?? 0, n);
      assert.equal(new Set(card.options).size, n);
      assert.ok((card.options ?? []).every((o) => o.trim()));
    }
  }
});

test("majority awards each voter on the larger side, including unanimous votes", () => {
  assert.deepEqual(
    scoreVote(["B", "A", "A", "A", "B"], false).points,
    [0, 1, 1, 1, 0],
  );
  assert.deepEqual(scoreVote(["A", "B", "B"], false).points, [0, 1, 1]);
  assert.deepEqual(scoreVote(["B", "B", "B"], false).points, [1, 1, 1]);
});
test("minority awards only a smaller nonempty group", () => {
  assert.deepEqual(
    scoreVote(["B", "A", "A", "A", "B"], true).points,
    [1, 0, 0, 0, 1],
  );
  assert.deepEqual(scoreVote(["A", "B", "B"], true).points, [1, 0, 0]);
  assert.deepEqual(scoreVote(["B", "B", "B"], true).points, [0, 0, 0]);
});
test("incomplete votes cannot score and ties always score zero", () => {
  for (const minority of [false, true]) {
    assert.deepEqual(scoreVote(["A", "B"], minority), {
      a: 1,
      b: 1,
      winning: null,
      points: [0, 0],
    });
    assert.throws(() => scoreVote(["A", null], minority));
    assert.throws(() => scoreVote([], minority));
  }
});
test("group split only accepts a whole count in group range", () => {
  for (const value of ["-1", "1.5", "3x", "", " ", "4", "Infinity", "3e0"])
    assert.equal(parseCount(value, 3), null);
  for (const value of [0, 1, 2, 3])
    assert.equal(parseCount(String(value), 3), value);
});
