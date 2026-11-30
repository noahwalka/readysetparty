import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { publicPacks } from "../src/content/ratings/catalog";
import { games } from "../src/lib/registry";
import type { Entry } from "../src/lib/types";
import { packBanks } from "./content-audit";
import { publicRatings, readAfterDarkDecks } from "./ratings-audit";

const ledgerPath = "docs/deck-overhaul-slots.json";
const baselineCommit = "1dda440f029117bce7e47f7d496dfd2218ae1f05";

type Deck = { slug: string; tier: string; cards: Entry[] };
type Approval = { content: string; review: string; batch: string };
type SlotDeck = {
  slug: string;
  tier: string;
  pending: string[];
  approved: Record<string, Approval>;
};
type Ledger = { baseline: string; decks: SlotDeck[] };
type Review = {
  card: Entry;
  existingId?: string;
  decision: string;
  qcDecision: string;
  scores: number[];
  assigned: string;
  safe: boolean;
  raunchiness?: string;
};
type ReviewPacket = {
  commissions: { gameId: string; tier: string | null; candidates: Review[] }[];
};

const read = <T>(file: string) => JSON.parse(readFileSync(file, "utf8")) as T;
const key = (deck: { slug: string; tier: string }) =>
  deck.slug + "/" + deck.tier;

function canonical(value: unknown): string {
  return JSON.stringify(value, (_key, entry: unknown) =>
    entry && typeof entry === "object" && !Array.isArray(entry)
      ? Object.fromEntries(
          Object.entries(entry).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
        )
      : entry,
  );
}

function digest(value: unknown) {
  return createHash("sha256").update(canonical(value)).digest("hex");
}

function playable(card: Entry) {
  // Pack builders can attach provenance to a reviewed card at integration.
  // The ledger still fingerprints every field of the integrated version.
  return Object.fromEntries(
    Object.entries(card).filter(
      ([field]) => !["sourceId", "gameId", "rating", "reviewed", "verification"].includes(field),
    ),
  );
}

function activeDecks(): Deck[] {
  const afterDark = readAfterDarkDecks();
  return games.flatMap((game) =>
    game.availableRatings.length
      ? [
          ...publicRatings.map((tier) => ({
            slug: game.slug,
            tier,
            cards: publicPacks[game.pack][game.slug][tier],
          })),
          { slug: game.slug, tier: "R", cards: afterDark[game.slug] },
        ]
      : [{
          slug: game.slug,
          tier: "Unrated",
          cards: packBanks[game.pack][game.slug] ?? [],
        }],
  );
}

function checkReview(review: Review, tier: string) {
  const audience = tier === "Unrated" ? "G" : tier;
  if (
    !["select", "reserve"].includes(review.qcDecision) ||
    review.scores.length !== 6 ||
    review.scores.some((score) => !Number.isInteger(score) || score < 7 || score > 10) ||
    review.scores.reduce((sum, score) => sum + score, 0) < 48 ||
    review.safe !== true ||
    review.assigned !== audience ||
    (tier === "R" && review.raunchiness !== "pass")
  ) {
    throw Error("Selected card lacks the required review approvals");
  }
}

function record(
  ledger: Ledger,
  active: Map<string, Map<string, Entry>>,
  batch: string,
  packet: ReviewPacket,
  operation: "--record" | "--add",
) {
  const decks = new Map(ledger.decks.map((deck) => [key(deck), deck]));
  for (const commission of packet.commissions) {
    const deckKey = key({ slug: commission.gameId, tier: commission.tier ?? "Unrated" });
    const deck = decks.get(deckKey);
    if (!deck) throw Error("Unknown deck " + deckKey);
    const pending = new Set(deck.pending);
    for (const review of commission.candidates.filter((row) => row.decision === "select")) {
      checkReview(review, deck.tier);
      const id = review.card.id;
      const served = active.get(deckKey)?.get(id);
      const previous = Object.hasOwn(deck.approved, id) ? deck.approved[id] : undefined;
      const known = pending.has(id) || Boolean(previous);
      const validSlot = operation === "--add"
        ? !known && review.existingId === undefined
        : known && review.existingId === id;
      if (!validSlot) {
        throw Error("Unexpected slot ID for " + operation + " in " + deckKey + ": " + id);
      }
      if (!served || digest(playable(served)) !== digest(playable(review.card))) {
        throw Error("Selection does not match a live slot in " + deckKey + ": " + id);
      }
      const content = digest(served);
      if (previous?.content === content) {
        throw Error("This version is already approved in " + deckKey + ": " + id);
      }
      pending.delete(id);
      deck.approved[id] = { content, review: digest(review), batch };
    }
    deck.pending = [...pending];
  }
}

function checkLedger(ledger: Ledger, active: Map<string, Map<string, Entry>>) {
  if (ledger.baseline !== baselineCommit || ledger.decks.length !== active.size) {
    throw Error("The inventory differs from the recorded baseline");
  }
  let pending = 0;
  let approved = 0;
  const seen = new Set<string>();
  for (const deck of ledger.decks) {
    const deckKey = key(deck);
    const cards = active.get(deckKey);
    const ids = [...deck.pending, ...Object.keys(deck.approved)];
    if (seen.has(deckKey) || !cards || new Set(ids).size !== ids.length ||
        ids.length !== cards.size || ids.some((id) => !cards.has(id))) {
      throw Error("Stable slot IDs differ in " + deckKey);
    }
    seen.add(deckKey);
    for (const [id, row] of Object.entries(deck.approved)) {
      if (row.content !== digest(cards.get(id))) {
        throw Error("Integrated card changed since review in " + deckKey + ": " + id);
      }
    }
    pending += deck.pending.length;
    approved += Object.keys(deck.approved).length;
  }
  console.log(approved + " approved live slots; " + pending + " pending; " + seen.size + " decks accounted for.");
}

const args = process.argv.slice(2);
const baselineFile = args[0] === "--initialize" ? args.splice(0, 2)[1] : undefined;
const byDeck = activeDecks();
const active = new Map(
  byDeck.map((deck) => [key(deck), new Map(deck.cards.map((card) => [card.id, card]))]),
);
const ledger: Ledger = baselineFile
  ? { baseline: baselineCommit, decks: read<Deck[]>(baselineFile).map((deck) => ({
      slug: deck.slug,
      tier: deck.tier,
      pending: deck.cards.map((card) => card.id),
      approved: {},
    })) }
  : read<Ledger>(ledgerPath);
const usage = "Use --record BATCH FILE for revisions or --add BATCH FILE for new slots.";
if (args.length % 3 !== 0) throw Error(usage);
for (let i = 0; i < args.length; i += 3) {
  const operation = args[i];
  if ((operation !== "--record" && operation !== "--add") || !args[i + 1]) throw Error(usage);
  record(ledger, active, args[i + 1], read<ReviewPacket>(args[i + 2]), operation);
}
checkLedger(ledger, active);
if (baselineFile || args.length) {
  writeFileSync(
    ledgerPath,
    '{\n  "baseline": ' + JSON.stringify(ledger.baseline) + ',\n  "decks": [\n' +
      ledger.decks.map((deck) => "    " + JSON.stringify(deck)).join(",\n") +
      "\n  ]\n}\n",
  );
}
