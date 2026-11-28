import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import {
  auditRatings,
  readAfterDarkDecks,
  validateTier,
  withinGameKey,
} from "../scripts/ratings-audit";
import { inventoryMarkdown } from "../scripts/ratings-inventory";
import { isRating, ratings } from "../src/lib/ratings";

test("registered banks and After Dark catalog match all 80 product decisions; all reported shortfalls are explicit", () => {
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

test("the build check permits server deck code and detects cards in browser assets and prerendered responses", (t) => {
  const fixture = mkdtempSync(join(tmpdir(), "party-build-check-"));
  t.after(() => rmSync(fixture, { recursive: true, force: true }));
  function write(file: string, data: string) {
    const path = join(fixture, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, data);
  }
  function checkBuild() {
    return spawnSync(
      process.execPath,
      ["--import", require.resolve("tsx"), resolve("scripts/check-public-build.ts")],
      {
        cwd: fixture,
        env: { ...process.env, TSX_TSCONFIG_PATH: resolve("tsconfig.json") },
        encoding: "utf8",
      },
    );
  }
  const card = {
    id: "fixture-in-server-deck",
    text: "A watercolor portrait of a slice of birthday cake",
  };
  write(
    "src/server/decks/after-dark.json",
    JSON.stringify({ version: 2, decks: { fixture: [card] } }),
  );
  write(".next/BUILD_ID", "build");
  write(
    ".next/server/app-paths-manifest.json",
    JSON.stringify({ "/api/decks/[slug]/route": "app/api/decks/[slug]/route.js" }),
  );
  write(".next/server/chunks/deck.js", JSON.stringify([card]));
  write(".next/static/main.js", "export const ready = true");
  const clean = checkBuild();
  assert.equal(clean.status, 0, clean.stderr);

  write("public/accidental.csv", card.text);
  write(".next/server/app/games/example.rsc", card.id);
  const contaminated = checkBuild();
  assert.equal(contaminated.status, 1);
  assert.match(contaminated.stderr, /public[/\\]accidental.csv/);
  assert.match(contaminated.stderr, /example.rsc/);
  assert.equal(contaminated.stderr.includes(card.text), false);
});

test("the checked-in After Dark catalog includes a playable deck for every supported game", async () => {
  const { games } = await import("../src/lib/registry");
  const decks = readAfterDarkDecks();
  const rated = games.filter((g) => g.availableRatings.includes("R"));
  assert.deepEqual(Object.keys(decks).sort(), rated.map((g) => g.slug).sort());
  for (const game of rated) assert.ok(decks[game.slug].length > 0);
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
