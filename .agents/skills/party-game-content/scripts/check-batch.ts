// Offline editorial check. This script never writes a deck or prints card text.
import { readFileSync, realpathSync } from "node:fs";
import { relative, isAbsolute, resolve, sep } from "node:path";
import { games, type RegisteredGame } from "../../../../src/lib/registry";
import { isRating, type Rating } from "../../../../src/lib/ratings";
import type { Entry } from "../../../../src/lib/types";
import { publicPacks } from "../../../../src/content/ratings/catalog";
import { inspectCard, packBanks } from "../../../../scripts/content-audit";
import {
  publicRatings,
  readAfterDarkDecks,
  validateTier,
  withinGameKey,
} from "../../../../scripts/ratings-audit";

type Disposition = "select" | "reserve" | "reject" | "rewrite" | "rerate";
interface Review {
  card: Entry;
  purpose: string;
  theme: string;
  structure: string;
  scores: number[];
  reason: string;
  rehearsal: string;
  novelty: string;
  assigned: Rating;
  safe: boolean;
  ratingReason: string;
  raunchiness?: "pass" | "fail" | "n/a";
  qcDecision: Disposition;
  decision: Disposition;
  existingId?: string;
}
interface Commission {
  gameId: string;
  tier: Rating | null;
  mode: "write" | "review";
  slots: number;
  candidates: Review[];
}

const hasText = (value: unknown) => typeof value === "string" && !!value.trim();
const discretionary = new Set(["reject", "rewrite", "rerate"]);
const decisions = new Set(["select", "reserve", ...discretionary]);
class BatchError extends Error {}
type BankRow = { card: Entry; tier: Rating | null };
type Comparable = { signature: string; words: Set<string>; label: string };
type Pending = Comparable & { keep: boolean };
function inside(parent: string, child: string) {
  const path = relative(parent, child);
  return !isAbsolute(path) && path !== ".." && !path.startsWith(".." + sep);
}

function catalog(
  game: RegisteredGame,
  afterDark: Record<string, Entry[]>,
): BankRow[] {
  if (game.availableRatings.length === 0)
    return (packBanks[game.pack][game.slug] ?? []).map((card) => ({
      card,
      tier: null as Rating | null,
    }));
  const publicDeck = publicPacks[game.pack][game.slug];
  const all = publicRatings.flatMap((tier) =>
    publicDeck[tier].map((card) => ({ card, tier: tier as Rating })),
  );
  if (game.availableRatings.includes("R")) {
    const cards = afterDark[game.slug];
    all.push(...cards.map((card) => ({ card, tier: "R" as const })));
  }
  return all;
}

// A surface-word signal for a human to inspect. Synonyms, recurring premises
// and repeated comic turns still need an independent semantic read.
const stop = new Set(
  "a an the to be of have do does you your i my or and in it for what would rather".split(
    " ",
  ),
);
function terms(card: Entry) {
  const strings = [card.text, card.parts, card.options].flat().filter(hasText);
  const words =
    strings
      .join(" ")
      .toLowerCase()
      .normalize("NFKC")
      .match(/[\p{L}\p{N}]+/gu) ?? [];
  return new Set(words.filter((w) => !stop.has(w)));
}
function similar(a: Set<string>, b: Set<string>) {
  if (Math.min(a.size, b.size) < 3) return false;
  const common = [...a].filter((w) => b.has(w)).length;
  return common / (a.size + b.size - common) >= 0.55;
}

function run(path: string) {
  let batch: { commissions?: Commission[] };
  try {
    batch = JSON.parse(readFileSync(path, "utf8"));
  } catch {
    throw new BatchError("Provide the path to a readable JSON batch.");
  }
  if (!batch || !Array.isArray(batch.commissions) || !batch.commissions.length)
    throw new BatchError("The batch needs a nonempty commissions array.");
  const afterDark = readAfterDarkDecks();
  const location = realpathSync(path);
  const calibrationPacket = resolve(
    ".agents/skills/party-game-content/references/calibration/pilot.json",
  );
  const outsideEditorialWorkspace =
    inside(process.cwd(), location) &&
    location !== calibrationPacket &&
    !inside(resolve("private-decks"), location);
  const banks = new Map(
    games.map((game) => [game.slug, catalog(game, afterDark)]),
  );
  const liveIds = new Set(
    [...banks.values()].flatMap((rows) => rows.map((row) => row.card.id)),
  );
  const pending = new Map<string, Pending[]>();
  const seenIds = new Set<string>();
  let failures = 0;
  function issue(row: string, why: string) {
    console.error(row + " — " + why);
    failures++;
  }
  batch.commissions.forEach((c, ci) => {
    const label = "Commission " + (ci + 1);
    const g = games.find((g) => g.slug === c?.gameId);
    if (!g || !Array.isArray(c.candidates) || !c.candidates.length)
      throw new BatchError(label + " needs a registered game and candidates.");
    if (
      g.availableRatings.length
        ? !isRating(c.tier) || !g.availableRatings.includes(c.tier)
        : c.tier !== null
    )
      throw new BatchError(label + " is unavailable at that rating.");
    if (
      outsideEditorialWorkspace &&
      (c.tier === "R" ||
        c.candidates.some(
          (r) => r?.assigned === "R" || r?.card?.rating === "R",
        ))
    )
      throw new BatchError(
        label + " contains an R batch outside the private editorial directory.",
      );
    if (
      !["write", "review"].includes(c.mode) ||
      !Number.isInteger(c.slots) ||
      c.slots < 1
    )
      throw new BatchError(label + " needs a mode and a positive slot count.");
    if (c.mode === "write" && c.candidates.length <= c.slots)
      issue(label, "draft more candidates than slots.");
    if (!g.contentKey) {
      issue(label, "this procedural game has no prompt bank.");
      return;
    }
    const existing = banks.get(g.slug)!.map((row) => ({
      ...row,
      signature: withinGameKey(g.slug, row.card),
      words: terms(row.card),
      label: row.card.id,
    }));
    const incoming = pending.get(g.slug) ?? [];
    pending.set(g.slug, incoming);
    let selected = 0;
    c.candidates.forEach((r, ri) => {
      const where = label + ", candidate " + (ri + 1);
      if (!r?.card || !hasText(r.card.id) || !hasText(r.card.text))
        throw new BatchError(where + " needs a complete card and ID.");
      if (seenIds.has(r.card.id))
        issue(where, "reuse of a batch ID; give revisions distinct batch IDs.");
      seenIds.add(r.card.id);
      if (
        ![
          r.purpose,
          r.theme,
          r.structure,
          r.reason,
          r.rehearsal,
          r.novelty,
          r.ratingReason,
        ].every(hasText)
      )
        issue(
          where,
          "missing editorial purpose, labels or independent review evidence.",
        );
      if (
        !Array.isArray(r.scores) ||
        r.scores.length !== 6 ||
        !r.scores.every((n) => Number.isInteger(n) && n >= 1 && n <= 10)
      )
        throw new BatchError(where + " needs six integers in the range 1–10.");
      if (
        !decisions.has(r.qcDecision) ||
        !decisions.has(r.decision) ||
        typeof r.safe !== "boolean" ||
        !isRating(r.assigned)
      )
        throw new BatchError(
          where +
            " needs an explicit decision, independent rating and safety result.",
        );
      const keep = !discretionary.has(r.decision);
      if (c.tier === "R" || r.assigned === "R") {
        if (r.raunchiness !== "pass" && r.raunchiness !== "fail")
          issue(where, "record the independent R raunchiness verdict.");
        if (keep && r.raunchiness !== "pass")
          issue(where, "R intensity veto.");
      }
      if (c.mode === "review" && !r.existingId)
        issue(where, "identify the existing card being reviewed.");
      const replaced = r.existingId
        ? existing.find((e) => e.card.id === r.existingId && e.tier === c.tier)
        : undefined;
      if (r.existingId && !replaced)
        issue(where, "existing card was not found at this tier.");
      if (r.existingId && r.card.id !== r.existingId)
        issue(where, "an existing-card revision must retain the original ID.");
      if (keep) {
        if (discretionary.has(r.qcDecision))
          issue(where, "independent QC did not clear this version.");
        if (
          Math.min(...r.scores) < 7 ||
          r.scores.reduce((a, b) => a + b, 0) < 48
        )
          issue(where, "score below the selection floor.");
        if (!r.safe || r.assigned !== (c.tier ?? "G"))
          issue(where, "safety or audience veto.");
        const shape = c.tier
          ? validateTier(g.slug, c.tier, [r.card], new Set(), new Set())
          : inspectCard(g.slug, r.card);
        if (
          g.slug === "tongue-twister-showdown" &&
          !["Warm-up", "Tricky"].includes(String(r.card.group))
        )
          shape.push("unsupported difficulty group");
        if (shape.length)
          issue(where, "card fails the production field checks for this game.");
        if (liveIds.has(r.card.id) && replaced?.card.id !== r.card.id)
          issue(where, "card ID already in use.");
      }
      const signature = withinGameKey(g.slug, r.card);
      const others = existing.filter((e) => e !== replaced);
      const inDeck = others.some((e) => e.signature === signature);
      const inBatch = incoming.filter((e) => e.signature === signature);
      if (inDeck || inBatch.length) {
        console.log(where + " — exact playable match found.");
        if (keep && (inDeck || inBatch.some((e) => e.keep)))
          issue(where, "duplicates a live or kept card.");
      }
      const words = terms(r.card);
      const matches = [...others, ...incoming].filter((e) =>
        similar(words, e.words),
      );
      if (matches.length)
        console.log(
          where +
            " — review word overlap: " +
            matches
              .slice(0, 3)
              .map((m) => m.label)
              .join(", ") +
            " (" +
            matches.length +
            " matches).",
        );
      incoming.push({ signature, words, keep, label: where });
      if (r.decision === "select") selected++;
      console.log(
        where +
          " — " +
          r.decision +
          ", " +
          r.scores.reduce((a, b) => a + b, 0) +
          "/60",
      );
    });
    if (selected > c.slots)
      issue(label, "selection exceeds commissioned slots.");
    console.log(label + " — " + selected + "/" + c.slots + " selected.");
  });
  if (failures) throw new BatchError(failures + " batch review issue(s).");
}
try {
  run(process.argv[2]);
} catch (error) {
  console.error(
    error instanceof BatchError
      ? error.message
      : "Batch check failed. Check the input format and catalog files.",
  );
  process.exitCode = 1;
}
