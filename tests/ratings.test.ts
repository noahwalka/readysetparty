import { test } from "node:test";
import assert from "node:assert/strict";
import {
  auditRatings,
  validateTier,
  withinGameKey,
} from "../scripts/ratings-audit";
import { inventoryMarkdown } from "../scripts/ratings-inventory";
import { isRating, ratings } from "../src/lib/ratings";

test("registered banks and archive match all 80 product decisions; all reported shortfalls are explicit", () => {
  const report = auditRatings();
  assert.deepEqual(report.issues, []);
  assert.equal(report.inventory.length, 80);
  assert.ok(report.ratedGames >= 20);
  const markdown = inventoryMarkdown(report);
  assert.equal(
    markdown.split("\n").filter((line) => /^\| \d+ \|/.test(line)).length,
    80,
  );
  for (const row of report.inventory) {
    const target = row.slug === "truth-or-dare" ? 200 : 100;
    if (row.rated)
      for (const r of ratings)
        if (row.counts[r] < target)
          assert.ok(
            row.shortfalls.some((label) => label.startsWith(r + " ")),
            row.slug,
          );
  }
});
test("card validation detects a renamed duplicate across tiers, malformed structured cards, duplicate IDs and mislabels", () => {
  const ids = new Set<string>(),
    content = new Set<string>();
  const card = {
    id: "fixture-choice",
    text: "Turn invisible",
    parts: ["Visit the Moon"],
    group: "Imaginary",
  };
  assert.deepEqual(
    validateTier("would-you-rather", "G", [card], ids, content),
    [],
  );
  const copy = {
    ...card,
    id: "fixture-second",
    text: "turn  invisible",
    rating: "PG-13",
  };
  const errors = validateTier(
    "would-you-rather",
    "PG",
    [copy],
    ids,
    content,
  ).join(" ");
  assert.match(errors, /repeated playable card/);
  assert.match(errors, /mismatched content rating/);
  assert.match(
    validateTier(
      "would-you-rather",
      "PG",
      [
        {
          ...card,
          id: "fixture-reversed",
          text: card.parts[0],
          parts: [card.text],
        },
      ],
      ids,
      content,
    ).join(" "),
    /repeated playable card/,
  );
  const malformed = validateTier(
    "would-you-rather",
    "PG",
    [{ ...card, gameId: "wrong", parts: [] }],
    ids,
    content,
  ).join(" ");
  assert.match(malformed, /missing paired/);
  assert.match(malformed, /duplicate ID/);
  assert.match(malformed, /incorrect game mapping/);
  for (const good of ratings) assert.equal(isRating(good), true);
  for (const bad of [null, "r", "PG13", {}, 42])
    assert.equal(isRating(bad), false);
});

test("build inspection handles encoded HTML and escaped Unicode script literals", async () => {
  const { decodedForInspection } = await import(
    "../scripts/decode-public-text"
  );
  assert.equal(
    decodedForInspection("Pat&#x27;s &quot;tea&amp;toast&quot;"),
    'Pat\'s "tea&toast"',
  );
  assert.equal(decodedForInspection(String.raw`\u2019\x21\u{1f680}`), "’!🚀");
});

test("sealed decks authenticate their game, contents and content key before returning any entries", async () => {
  const { randomBytes, createCipheriv } = await import("node:crypto");
  const { decodeKey, decryptDeck } = await import("../src/server/decks/crypt");
  const key = randomBytes(32),
    iv = randomBytes(12),
    slug = "fixture-game";
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  cipher.setAAD(Buffer.from(slug));
  const data = Buffer.concat([
    cipher.update(JSON.stringify([{ id: "fixture", text: "Sample" }]), "utf8"),
    cipher.final(),
  ]);
  const sealed = {
    count: 1,
    groups: {},
    data: data.toString("base64"),
    iv: iv.toString("base64"),
    tag: cipher.getAuthTag().toString("base64"),
  };
  assert.equal(
    decryptDeck(slug, sealed, decodeKey(key.toString("base64") + "\n")).length,
    1,
  );
  assert.throws(() => decryptDeck("different-game", sealed, key));
  assert.throws(() => decryptDeck(slug, sealed, randomBytes(32)));
  data[0] ^= 1;
  assert.throws(() =>
    decryptDeck(slug, { ...sealed, data: data.toString("base64") }, key),
  );
  assert.throws(() => decodeKey("invalid"));
});

test("spoken target variants and a reversed secret pair cannot repeat across tiers", () => {
  for (const slug of ["one-word-clues", "20-questions", "forehead-guess"])
    assert.equal(
      withinGameKey(slug, { id: "first", text: "A lantern" }),
      withinGameKey(slug, { id: "next", text: "lantern" }),
    );
  assert.equal(
    withinGameKey("odd-word-out", {
      id: "left",
      text: "A saucer",
      alternate: "Plate",
    }),
    withinGameKey("odd-word-out", {
      id: "right",
      text: "The plate",
      alternate: "Saucer",
    }),
  );
});
