import test from "node:test";
import assert from "node:assert/strict";
import {
  closest,
  parseGuess,
  verdict,
  memoryRounds,
  removeOne,
  recall,
} from "../src/packs/quiz/logic";
import { banks } from "../src/packs/quiz/content";
import { games } from "../src/packs/quiz/registry";

const publishers = new Set([
  "handbook.fide.com",
  "oceanservice.noaa.gov",
  "www.fisheries.noaa.gov",
  "www.nasa.gov",
  "www.usmint.gov",
  "www.fivb.com",
]);

test("quiz pack includes nine well-formed, mapped decks and traceable factual answers", () => {
  assert.deepEqual(
    games.map((g) => g.number),
    Array.from({ length: 9 }, (_, i) => 67 + i),
  );
  assert.deepEqual(Object.keys(banks).sort(), games.map((g) => g.slug).sort());
  const ids = new Set<string>();
  for (const [slug, cards] of Object.entries(banks)) {
    assert.ok(cards.length >= 20, slug);
    assert.equal(
      cards.length,
      new Set(cards.map((c) => c.text.trim().toLowerCase())).size,
      slug,
    );
    for (const c of cards) {
      assert.ok(c.text && c.id);
      assert.ok(!ids.has(c.id));
      ids.add(c.id);
      if (
        [
          "party-trivia",
          "true-or-false",
          "emoji-puzzles",
          "riddle-race",
        ].includes(slug)
      ) {
        assert.ok(c.answer && c.explanation, c.id);
      }
      if (["party-trivia", "true-or-false"].includes(slug) || c.source) {
        const source = new URL(String(c.source));
        assert.equal(source.protocol, "https:");
        const publicDataset =
          source.hostname === "raw.githubusercontent.com" &&
          /^\/(openstax|nvkelso)\//.test(source.pathname);
        assert.ok(
          publishers.has(source.hostname) || publicDataset,
          "Unreviewed factual publisher",
        );
        assert.match(String(c.reviewed), /^\d{4}-\d{2}-\d{2}$/);
      }
      if (slug === "true-or-false")
        assert.ok(["True", "False"].includes(String(c.answer)));
      if (slug === "closest-guess-wins")
        assert.ok(Number.isFinite(c.value) && c.unit && c.explanation, c.id);
      if (slug === "higher-or-lower")
        assert.ok(
          Number.isFinite(c.a) &&
            Number.isFinite(c.b) &&
            c.left &&
            c.unit &&
            c.explanation,
          c.id,
        );
    }
  }
});
test("numeric inputs reject nonfinite, ambiguous and unsupported precision while accepting zero", () => {
  for (const s of [
    "",
    " ",
    "Infinity",
    "1e999",
    "--8",
    "1,2",
    "0x60",
    "1000000001",
    "1.2345",
    "1km",
  ])
    assert.equal(parseGuess(s), null, s);
  for (const s of ["0", "-10.5", " +.25 ", "1000000000", "-0.001"])
    assert.equal(parseGuess(s), Number(s));
});
test("numeric scoring awards all tied closest guesses including decimal and duplicate guesses", () => {
  assert.deepEqual(closest([1.4, 1.6, 1.4, 1.9], 1.5), [
    { difference: 0.1, point: 1 },
    { difference: 0.1, point: 1 },
    { difference: 0.1, point: 1 },
    { difference: 0.4, point: 0 },
  ]);
  assert.deepEqual(
    closest([1, 0, -1], 0).map((r) => r.point),
    [0, 1, 0],
  );
  assert.deepEqual(
    [verdict(1, 0), verdict(1, 1), verdict(1, 2)],
    ["Lower", "Equal", "Higher"],
  );
});
test("recall is case-insensitive and ignores duplication and mismatches", () => {
  assert.deepEqual(
    recall(["Pinecone", "Window", "Mug"], "  mUg; MUG\nWindow, Pine, wrong"),
    ["Window", "Mug"],
  );
  assert.deepEqual(recall(["Pinecone"], ""), []);
});
test("the two memory games have separate word pools and complete six-word rounds", () => {
  const flash = new Set(
    banks["memory-flash"].map((c) => c.text.trim().toLowerCase()),
  );
  const missing = banks["whats-missing"].map((c) =>
    c.text.trim().toLowerCase(),
  );
  assert.equal(flash.size % 6, 0);
  assert.equal(missing.length % 6, 0);
  assert.deepEqual(
    missing.filter((word) => flash.has(word)),
    [],
  );
});

test("six-word rounds use the entire bank exactly once, and exactly one word vanishes", () => {
  for (const slug of ["memory-flash", "whats-missing"]) {
    const words = banks[slug].map((c) => c.text);
    const rounds = memoryRounds(words, () => 0.4);
    assert.deepEqual(rounds.flat().sort(), words.toSorted());
    for (const items of rounds) {
      assert.equal(new Set(items).size, 6);
      for (const pos of [0, 0.51, 0.999999]) {
        const gone = removeOne(items, () => pos);
        assert.deepEqual(
          gone.remaining,
          items.filter((x) => x !== gone.missing),
        );
        assert.equal(gone.remaining.length, 5);
      }
    }
  }
});
