import assert from "node:assert/strict";
import test from "node:test";
import { games } from "../src/packs/words/registry";
import { banks } from "../src/packs/words/content";
import {
  checkLink,
  freshFuse,
  randomFuseMs,
  updateFuse,
} from "../src/packs/words/logic";

test("all word games have enough distinct complete entries or use the cooperative counter", () => {
  assert.deepEqual(
    games.map((g) => g.number),
    [23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 79, 80],
  );
  assert.deepEqual(
    Object.keys(banks).sort(),
    games
      .filter((g) => g.number !== 79)
      .map((g) => g.slug)
      .sort(),
  );
  for (const [slug, cards] of Object.entries(banks)) {
    assert.ok(
      cards.length >= (["categories", "name-five"].includes(slug) ? 40 : 20),
    );
    assert.equal(new Set(cards.map((card) => card.id)).size, cards.length);
    assert.equal(
      new Set(cards.map((card) => card.text.toLowerCase())).size,
      cards.length,
    );
    for (const { text, extra } of cards) {
      assert.ok(text.trim());
      if (
        [
          "letter-categories",
          "last-letter-chain",
          "opposite-attack",
          "forbidden-letter",
        ].includes(slug)
      )
        assert.ok(extra?.trim());
      if (slug === "letter-categories") assert.match(text, /^[A-Z]$/);
      if (slug === "forbidden-letter") assert.match(extra!, /^[A-Z]$/);
    }
  }
});

test("word bomb preserves its deadline across passes and expires before a late handoff", () => {
  const running = updateFuse(freshFuse, {
    type: "start",
    now: 100,
    duration: 1400,
  });
  const passed = updateFuse(running, { type: "pass", now: 1100, players: 3 });
  assert.equal(passed.holder, 1);
  assert.equal(passed.deadline, 1500);
  const expired = updateFuse(passed, { type: "pass", now: 1500, players: 3 });
  assert.equal(expired.phase, "expired");
  assert.equal(expired.holder, 1);
  assert.deepEqual(
    updateFuse(expired, { type: "start", now: 4000, duration: 400 }),
    expired,
  );
  assert.deepEqual(updateFuse(expired, { type: "reset" }), freshFuse);
});

test("word bomb can only pause before expiration, preserves remaining time and wraps the holder", () => {
  const running = updateFuse(freshFuse, {
    type: "start",
    now: 0,
    duration: 2500,
  });
  const second = updateFuse(running, { type: "pass", now: 500, players: 2 });
  assert.equal(
    updateFuse(second, { type: "pass", now: 600, players: 2 }).holder,
    0,
  );
  const paused = updateFuse(second, { type: "pause", now: 1250 });
  assert.equal(paused.remaining, 1250);
  assert.deepEqual(
    updateFuse(paused, { type: "pass", now: 3000, players: 2 }),
    paused,
  );
  const resumed = updateFuse(paused, { type: "resume", now: 4000 });
  assert.equal(resumed.deadline, 5250);
  assert.equal(
    updateFuse(resumed, { type: "pause", now: 5251 }).phase,
    "expired",
  );
  assert.equal(
    randomFuseMs(() => 0),
    18000,
  );
  assert.equal(
    randomFuseMs(() => 0.999),
    45000,
  );
});

test("last-letter chain rejects empty, overly long, repeated and mismatched entries", () => {
  const words = ["Cat", "Tent"];
  assert.equal(checkLink("Tent", "  tree house ", words), "");
  for (const entry of ["", "cat", "tent", "t".repeat(51), "tr3e", "tree!"])
    assert.ok(checkLink("Tent", entry, words));
});
