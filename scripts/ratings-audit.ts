import { existsSync, readFileSync } from "node:fs";
import { auditContent, inspectCard, packBanks } from "./content-audit";
import { games, type RegisteredGame } from "../src/lib/registry";
import { ratings, type Rating, type PublicRating } from "../src/lib/ratings";
import type { Entry } from "../src/lib/types";
import {
  decryptDeck,
  decodeKey,
  type SealedDeck,
} from "../src/server/decks/crypt";
import { publicPacks as curatedPacks } from "../src/content/ratings/catalog";
import { publicEditions } from "../src/content/editions/public";

const publicPacks: Record<
  string,
  Record<string, Record<PublicRating, Entry[]>>
> = curatedPacks;
export const publicRatings: PublicRating[] = ["G", "PG", "PG-13"];
const priority = [
  1, 2, 3, 4, 5, 6, 13, 14, 23, 24, 35, 37, 47, 48, 58, 59, 61, 64, 65, 77,
];
export function readArchive() {
  return JSON.parse(
    readFileSync("src/server/decks/after-dark.json", "utf8"),
  ) as { version: number; decks: Record<string, SealedDeck> };
}
export function localContentKey() {
  const path = ".party-secrets/after-dark.key";
  const encoded =
    process.env.AFTER_DARK_CONTENT_KEY ||
    (existsSync(path) ? readFileSync(path, "utf8") : "");
  return encoded ? decodeKey(encoded) : null;
}

function normalize(value: unknown): unknown {
  if (typeof value === "string")
    return value
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/[.?!]+$/, "");
  if (Array.isArray(value)) return value.map(normalize);
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => [k, normalize(v)]),
    );
  return value;
}
function stable(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => [k, stable(v)]),
    );
  return value;
}
const fingerprints = (card: Entry) =>
  JSON.stringify(
    normalize(
      Object.fromEntries(
        Object.entries(card).filter(
          ([k]) =>
            ![
              "id",
              "group",
              "rating",
              "gameId",
              "source",
              "sourceId",
              "reviewed",
              "verification",
              "explanation",
            ].includes(k),
        ),
      ),
    ),
  );
function targetName(value: unknown) {
  return String(normalize(value)).replace(/^(?:a|an|the) /, "");
}

export function withinGameKey(slug: string, card: Entry) {
  // A leading article cannot distinguish two hidden targets in spoken play.
  if (
    [
      "20-questions",
      "one-word-clues",
      "forehead-guess",
      "guess-the-word",
      "word-imposter",
    ].includes(slug)
  )
    return JSON.stringify(targetName(card.text));
  if (slug === "odd-word-out")
    return JSON.stringify([card.text, card.alternate].map(targetName).sort());
  if (slug === "forbidden-clues" && Array.isArray(card.forbidden))
    return JSON.stringify([
      targetName(card.text),
      card.forbidden.map(normalize).sort(),
    ]);
  const symmetric = [
    "would-you-rather",
    "this-or-that",
    "rank-it",
    "one-has-to-go",
  ];
  if (symmetric.includes(slug) && Array.isArray(card.parts)) {
    return JSON.stringify([card.text, ...card.parts].map(normalize).sort());
  }
  if (
    ["majority-wins", "minority-wins", "predict-my-ranking"].includes(slug) &&
    Array.isArray(card.options)
  ) {
    return JSON.stringify([
      normalize(card.text),
      card.options.map(normalize).sort(),
    ]);
  }
  return fingerprints(card);
}

const original = (card: Entry) =>
  JSON.stringify(
    stable(
      Object.fromEntries(
        Object.entries(card).filter(([k]) => !["rating", "gameId"].includes(k)),
      ),
    ),
  );
function groups(cards: Entry[]) {
  const result: Record<string, number> = {};
  for (const c of cards)
    if (typeof c.group === "string")
      result[c.group] = (result[c.group] ?? 0) + 1;
  return result;
}
export function validateTier(
  slug: string,
  tier: Rating,
  cards: Entry[],
  ids: Set<string>,
  seen: Set<string>,
) {
  const issues: string[] = [];
  cards.forEach((c, index) => {
    const where = slug + " " + tier + " card " + (index + 1); // No protected text or IDs in output.
    if (!c || typeof c !== "object") {
      issues.push(where + ": malformed entry");
      return;
    }
    for (const problem of inspectCard(slug, c))
      issues.push(where + ": " + problem);
    if (c.rating !== undefined && c.rating !== tier)
      issues.push(where + ": mismatched content rating");
    if (c.gameId !== undefined && c.gameId !== slug)
      issues.push(where + ": incorrect game mapping");
    if (ids.has(c.id)) issues.push(where + ": duplicate ID");
    ids.add(c.id);
    const signature = withinGameKey(slug, c);
    if (seen.has(signature))
      issues.push(where + ": repeated playable card within or across ratings");
    seen.add(signature);
    if (slug === "truth-or-dare" && c.group !== "Truth" && c.group !== "Dare")
      issues.push(where + ": invalid Truth or Dare partition");
    if (
      slug === "would-you-rather" &&
      c.group !== "Everyday" &&
      c.group !== "Imaginary"
    )
      issues.push(where + ": invalid dilemma category");
  });
  return issues;
}
export type RatedRow = {
  number: number;
  name: string;
  slug: string;
  originals: number;
  rated: boolean;
  counts: Record<Rating, number>;
  partitions: Record<Rating, Record<string, number>>;
  shortfalls: string[];
};
export function auditRatings() {
  const legacy = auditContent(),
    archive = readArchive(),
    key = localContentKey();
  const issues: string[] = [];
  const inventory: RatedRow[] = [];
  const ids = new Set<string>();
  const structures = new Set<string>(),
    sourceIds = new Set<string>();
  const tierSourceIds = Object.fromEntries(
    ratings.map((r) => [r, new Set<string>()]),
  ) as Record<Rating, Set<string>>;
  const addProvenance = (c: Entry, r?: Rating) => {
    structures.add(fingerprints(c));
    const id = typeof c.sourceId === "string" ? c.sourceId : c.id;
    sourceIds.add(id);
    if (r) tierSourceIds[r].add(id);
  };
  const rated = games.filter((g) => g.availableRatings.length);
  const registered = new Set(rated.map((g) => g.slug));
  if (archive.version !== 1) issues.push("Unknown encrypted archive version");
  for (const [pack, bank] of Object.entries(publicPacks))
    for (const slug of Object.keys(bank))
      if (!rated.some((g) => g.slug === slug && g.pack === pack))
        issues.push(pack + ": unsupported public game mapping " + slug);
  for (const slug of Object.keys(archive.decks))
    if (!registered.has(slug))
      issues.push("Unregistered encrypted deck: " + slug);
  for (const n of priority)
    if (!rated.some((g) => g.number === n))
      issues.push("Missing rating support for a priority game: " + n);
  for (const g of games) {
    const legacyDeck = packBanks[g.pack]?.[g.slug] ?? [];
    const row: RatedRow = {
      number: g.number,
      name: g.name,
      slug: g.slug,
      rated: registered.has(g.slug),
      originals: legacyDeck.length,
      counts: { G: 0, PG: 0, "PG-13": 0, R: 0 },
      partitions: { G: {}, PG: {}, "PG-13": {}, R: {} },
      shortfalls: [],
    };
    inventory.push(row);
    if (!row.rated) {
      for (const c of legacyDeck) {
        if (ids.has(c.id))
          issues.push(g.slug + ": duplicate ID in active banks");
        ids.add(c.id);
        addProvenance(c);
      }
      continue;
    }
    const pack = publicPacks[g.pack]?.[g.slug];
    const sealed = archive.decks[g.slug];
    if (!pack) issues.push(g.slug + ": no public deck mapping");
    if (!sealed) issues.push(g.slug + ": no encrypted deck");
    if (!ratings.every((r) => g.availableRatings.includes(r)))
      issues.push(g.slug + ": missing registered rating");
    if (
      pack &&
      Object.keys(pack).some((r) => !publicRatings.includes(r as PublicRating))
    )
      issues.push(g.slug + ": unexpected rating in public bank");
    const seen = new Set<string>(),
      liveById = new Map<string, Entry>();
    for (const r of ratings) {
      let cards: Entry[] | null;
      if (r === "R") {
        if (!sealed) continue;
        if (
          !Number.isInteger(sealed.count) ||
          sealed.count < 1 ||
          Buffer.from(sealed.iv, "base64").length !== 12 ||
          Buffer.from(sealed.tag, "base64").length !== 16 ||
          !sealed.data
        )
          issues.push(g.slug + ": malformed encrypted deck");
        row.counts.R = sealed.count;
        row.partitions.R = sealed.groups;
        cards = null;
        if (key) {
          try {
            cards = decryptDeck(g.slug, sealed, key);
          } catch {
            issues.push(
              g.slug + ": encrypted deck failed authenticated decryption",
            );
          }
          if (
            cards &&
            (cards.length !== sealed.count ||
              JSON.stringify(stable(groups(cards))) !==
                JSON.stringify(stable(sealed.groups)))
          )
            issues.push(g.slug + ": encrypted manifest disagrees with cards");
        }
      } else {
        cards = pack?.[r] ?? [];
        row.counts[r] = cards.length;
        row.partitions[r] = groups(cards);
      }
      if (!row.counts[r])
        issues.push(g.slug + " " + r + ": empty advertised deck");
      if (cards) {
        issues.push(...validateTier(g.slug, r, cards, ids, seen));
        for (const c of cards) {
          addProvenance(c, r);
          liveById.set(c.id, c);
        }
      }
      if (g.slug === "truth-or-dare") {
        for (const group of ["Truth", "Dare"]) {
          const count = row.partitions[r][group] ?? 0;
          if (count === 0)
            issues.push(g.slug + " " + r + ": empty " + group + " partition");
          if (count < 100)
            row.shortfalls.push(r + " " + group + " " + count + "/100");
        }
      } else if (row.counts[r] < 100)
        row.shortfalls.push(r + " " + row.counts[r] + "/100");
      if (g.slug === "would-you-rather")
        for (const group of ["Everyday", "Imaginary"]) {
          if (!row.partitions[r][group])
            issues.push(g.slug + " " + r + ": empty " + group + " setting");
        }
    }
    if (key) {
      const editions = Object.values(publicEditions[g.slug] ?? {});
      const replacements = new Map(
        editions.flatMap((edition) =>
          (edition.replace ?? []).map((card) => [card.id, card] as const),
        ),
      );
      const retired = new Set(
        editions.flatMap((edition) => edition.remove ?? []),
      );
      for (const card of legacyDeck) {
        const live = liveById.get(card.id);
        if (retired.has(card.id)) {
          if (live) issues.push(g.slug + ": retired entry is still served");
        } else if (
          !live ||
          original(live) !== original(replacements.get(card.id) ?? card)
        ) {
          issues.push(
            g.slug + ": legacy entry does not match its editorial disposition",
          );
        }
      }
    }
  }
  return {
    issues,
    inventory,
    ratedGames: rated.length,
    gamesMeetingTargets: inventory.filter(
      (row) => row.rated && !row.shortfalls.length,
    ).length,
    tiersMeetingTargets: inventory
      .filter((row) => row.rated)
      .reduce(
        (total, row) =>
          total +
          ratings.filter((r) =>
            row.slug === "truth-or-dare"
              ? (row.partitions[r].Truth ?? 0) >= 100 &&
                (row.partitions[r].Dare ?? 0) >= 100
              : row.counts[r] >= 100,
          ).length,
        0,
      ),
    protectedVerified: !!key,
    uniqueStructuredCards: key ? structures.size : null,
    uniqueSourceIds: key ? sourceIds.size : null,
    perRatingSourceIds: Object.fromEntries(
      ratings.map((r) => [r, r === "R" && !key ? null : tierSourceIds[r].size]),
    ),
    originalEntries: legacy.entries,
    tierTotals: Object.fromEntries(
      ratings.map((r) => [r, inventory.reduce((n, x) => n + x.counts[r], 0)]),
    ),
    playableEntries: inventory.reduce(
      (n, x) =>
        n +
        (x.rated
          ? Object.values(x.counts).reduce((a, b) => a + b, 0)
          : x.originals),
      0,
    ),
  };
}
export function assertProtectedSources(): Record<string, Entry[]> {
  const key = localContentKey();
  if (!key)
    throw new Error(
      "Supply AFTER_DARK_CONTENT_KEY or the ignored local key for the protected-content inspection.",
    );
  const vault = readArchive();
  const supported = games.filter((g: RegisteredGame) =>
    g.availableRatings.includes("R"),
  );
  if (!supported.length || Object.keys(vault.decks).length !== supported.length)
    throw new Error(
      "Build and seal every rated game's deck before checking public output.",
    );
  return Object.fromEntries(
    supported.map((g) => [
      g.slug,
      decryptDeck(g.slug, vault.decks[g.slug], key),
    ]),
  );
}
