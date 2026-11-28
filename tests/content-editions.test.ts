import test from "node:test";
import assert from "node:assert/strict";
import { applyEdition } from "../src/content/editions/apply";
import { publicEditions } from "../src/content/editions/public";
import unclassified from "../src/content/editions/unrated.json";
import { games } from "../src/lib/registry";
import { publicPacks } from "../src/content/ratings/catalog";
import { packBanks } from "../scripts/content-audit";

test("replacing a card preserves its slot and drops obsolete clues and attribution", () => {
  const original = [
    {
      id: "one",
      text: "Old prompt",
      sourceId: "shared",
      forbidden: ["a", "b", "c"],
    },
    { id: "two", text: "Retired" },
    { id: "three", text: "Kept" },
  ];
  const revised = { id: "one", text: "Rewritten", forbidden: ["x", "y", "z"] };
  const extra = { id: "four", text: "New turn" };
  assert.deepEqual(
    applyEdition(original, {
      replace: [revised],
      remove: ["two"],
      add: [extra],
    }),
    [revised, original[2], extra],
  );
  assert.equal(original[0].sourceId, "shared");
  assert.throws(() => applyEdition(original, { remove: ["missing"] }));
  assert.throws(() =>
    applyEdition(original, { replace: [revised], remove: ["one"] }),
  );
  assert.throws(() => applyEdition(original, { add: [extra, extra] }));
});

test("each public destination publishes its approved fields in exactly the intended bank", () => {
  for (const [slug, tiers] of Object.entries(publicEditions)) {
    const game = games.find((g) => g.slug === slug)!;
    for (const [tier, edition] of Object.entries(tiers)) {
      assert.ok(tier === "G" || tier === "PG" || tier === "PG-13");
      const live = publicPacks[game.pack][slug][tier];
      const slots = new Map(live.map((card) => [card.id, card]));
      for (const card of [...(edition.replace ?? []), ...(edition.add ?? [])])
        assert.deepEqual(slots.get(card.id), card);
      for (const id of edition.remove ?? []) assert.ok(!slots.has(id));
    }
  }
  for (const slug of Object.keys(unclassified)) {
    const game = games.find((g) => g.slug === slug)!;
    assert.deepEqual(game.availableRatings, []);
    assert.ok(packBanks[game.pack][slug].length > 0);
  }
});
