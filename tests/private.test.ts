import { test } from "node:test";
import assert from "node:assert/strict";
import {
  dealWords,
  mixAnswers,
  outcome,
  validAnswers,
} from "../src/packs/private/mechanics";
import { games } from "../src/packs/private/registry";
import { banks } from "../src/packs/private/content";

test("every bluffing bank is complete and mapped, without duplicate prompts or IDs", () => {
  assert.equal(games.length, 8);
  const ids = new Set<string>();
  for (const game of games) {
    if (game.slug === "two-truths-and-a-lie") {
      assert.equal(banks[game.slug], undefined);
      continue;
    }
    const cards = banks[game.slug];
    assert.ok(cards.length >= 20);
    assert.equal(new Set(cards.map((c) => c.text)).size, cards.length);
    for (const card of cards) {
      assert.ok(!ids.has(card.id));
      ids.add(card.id);
      assert.ok(card.text.trim());
      if (game.engine === "odd-word") {
        assert.equal(typeof card.alternate, "string");
        assert.notEqual(card.alternate, card.text);
      }
      if (game.engine === "rulekeeper") {
        for (const key of ["accepted", "rejected"])
          assert.ok(
            typeof card[key] === "string" && card[key].trim().length > 0,
          );
      }
      if (game.engine === "alibi") {
        assert.ok(Array.isArray(card.questions));
        assert.equal(card.questions.length, 3);
        assert.equal(new Set(card.questions).size, 3);
        assert.ok(
          card.questions.every((q) => typeof q === "string" && q.endsWith("?")),
        );
      }
    }
  }
  // The first edition contained 144 slots. Later editions can add complete rounds.
  assert.ok(ids.size >= 144);
});

test("every player can be the unique outsider, with one related word or no word", () => {
  for (const count of [3, 4, 12])
    for (let i = 0; i < count; i++) {
      for (const other of [undefined, "Mug"]) {
        const deal = dealWords(count, "Cup", other, () => (i + 0.25) / count);
        assert.equal(deal.outsider, i);
        assert.equal(deal.assignments[i], other ?? null);
        assert.equal(
          deal.assignments.filter((v) => v === "Cup").length,
          count - 1,
        );
      }
    }
  assert.throws(() => dealWords(2, "Cup", undefined));
});

test("one revote only; incorrect accusations and unresolved ties favor the outsider", () => {
  assert.equal(outcome(null, 0, false), "revote");
  assert.equal(outcome(null, 0, true), "outsider");
  assert.equal(outcome(0, 0, false), "group");
  assert.equal(outcome(0, 1, true), "outsider");
});

test("anonymous answer shuffle keeps matching text connected to its actual author", () => {
  const answers = ["same", "distinct", "same"];
  const mixed = mixAnswers(answers, () => 0.01);
  assert.deepEqual(
    mixed.map((x) => x.author),
    [1, 2, 0],
  );
  assert.deepEqual(
    mixed.map((x) => x.answer),
    ["distinct", "same", "same"],
  );
  assert.ok(mixed.every((x) => answers[x.author] === x.answer));
});

test("private input rejects missing, blank or overlength responses", () => {
  assert.ok(validAnswers(["one", "a".repeat(180)]));
  assert.ok(!validAnswers(["one", "  "]));
  assert.ok(!validAnswers(["a".repeat(181)]));
});
