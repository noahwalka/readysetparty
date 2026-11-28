import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { games, categories, featuredNumbers } from "../src/lib/registry";
import type { Entry } from "../src/lib/types";
import { banks as acting } from "../src/packs/acting/content";
import { banks as people } from "../src/packs/people/content";
import { banks as privateBanks } from "../src/packs/private/content";
import { banks as quiz } from "../src/packs/quiz/content";
import { banks as social } from "../src/packs/social/content";
import { banks as words } from "../src/packs/words/content";

export const packBanks: Record<string, Record<string, Entry[]>> = {
  acting,
  people,
  private: privateBanks,
  quiz,
  social,
  words,
};
const procedural = new Set(["two-truths-and-a-lie", "count-to-20"]);
const nonempty = (v: unknown): v is string =>
  typeof v === "string" && v.trim().length > 0;
function list(v: unknown, min: number, max = min): v is string[] {
  return (
    Array.isArray(v) &&
    v.length >= min &&
    v.length <= max &&
    v.every(nonempty) &&
    new Set(v.map((x) => x.trim().toLowerCase())).size === v.length
  );
}
const normalize = (s: string) =>
  s.normalize("NFKC").toLowerCase().trim().replace(/\s+/g, " ");
const isSlug = (s: unknown) =>
  typeof s === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s);
const hasSource = (card: Entry) =>
  nonempty(card.source) &&
  URL.canParse(card.source) &&
  new URL(card.source).protocol === "https:";
const reviewed = (date: unknown) =>
  nonempty(date) &&
  /^\d{4}-\d{2}-\d{2}$/.test(date) &&
  Number.isFinite(Date.parse(date)) &&
  new Date(date).toISOString().slice(0, 10) === date;

export function inspectCard(slug: string, c: Entry): string[] {
  const errors: string[] = [];
  const need = (ok: unknown, problem: string) => {
    if (!ok) errors.push(problem);
  };
  const fields = (...keys: string[]) =>
    keys.forEach((key) => need(nonempty(c[key]), "missing " + key));
  fields("id", "text");
  if (
    [
      "would-you-rather",
      "this-or-that",
      "take-the-deal",
      "fake-movie-trailer",
    ].includes(slug)
  )
    need(list(c.parts, 1), "missing paired option, consequence, or genre");
  if (slug === "rank-it")
    need(list(c.parts, 2, 4), "ranking must have 3–5 distinct items");
  if (slug === "one-has-to-go")
    need(list(c.parts, 3), "must have four options");
  if (
    ["rank-it", "one-has-to-go", "would-you-rather", "this-or-that"].includes(
      slug,
    ) &&
    Array.isArray(c.parts) &&
    nonempty(c.text)
  ) {
    need(
      c.parts.every((p) => nonempty(p) && normalize(p) !== normalize(c.text)),
      "repeated option",
    );
  }
  if (slug === "forbidden-word-interview") {
    need(list(c.parts, 2), "missing words or interview questions");
    if (list(c.parts, 2)) {
      need(
        list(c.parts[0].split(","), 3),
        "expected three distinct forbidden words",
      );
      need(c.parts[1].includes("?"), "missing suggested question");
    }
  }
  if (["majority-wins", "minority-wins"].includes(slug))
    need(list(c.options, 2), "must have two voting options");
  if (["predict-my-ranking", "draft-your-crew"].includes(slug))
    need(list(c.options, 3), "must have three distinct options or roles");
  if (
    [
      "last-letter-chain",
      "opposite-attack",
      "letter-categories",
      "forbidden-letter",
    ].includes(slug)
  )
    fields("extra");
  if (slug === "letter-categories")
    need(/^[A-Z]$/.test(c.text), "invalid starting letter");
  if (slug === "forbidden-letter")
    need(
      nonempty(c.extra) && /^[A-Z]$/.test(c.extra),
      "invalid forbidden letter",
    );
  if (slug === "forbidden-clues")
    need(list(c.forbidden, 3), "missing three distinct forbidden clues");
  if (slug === "emotion-switch") fields("emotion");
  if (slug === "back-to-back-drawing") {
    need(
      Array.isArray(c.design) &&
        c.design.length >= 2 &&
        c.design.every(
          (shape) =>
            Array.isArray(shape) &&
            shape.length === 4 &&
            [
              "circle",
              "ring",
              "square",
              "box",
              "triangle",
              "diamond",
              "line",
              "bar",
              "dot",
            ].includes(shape[0]) &&
            shape.slice(1).every(Number.isFinite) &&
            shape[1] >= 0 &&
            shape[1] <= 100 &&
            shape[2] >= 0 &&
            shape[2] <= 100 &&
            shape[3] > 0,
        ),
      "malformed drawing design",
    );
  }
  if (slug === "odd-word-out") {
    fields("alternate");
    need(c.alternate !== c.text, "outsider must have a different word");
  }
  if (slug === "guess-the-secret-rule") {
    fields("accepted", "rejected");
    need(c.accepted !== c.rejected, "identical accepted and rejected examples");
  }
  if (slug === "alibi")
    need(list(c.questions, 3), "missing three distinct witness questions");
  if (
    ["party-trivia", "true-or-false", "emoji-puzzles", "riddle-race"].includes(
      slug,
    )
  )
    fields("answer", "explanation");
  if (slug === "emoji-puzzles") fields("category");
  if (["party-trivia", "true-or-false"].includes(slug))
    need(
      hasSource(c) && reviewed(c.reviewed),
      "missing HTTPS source or review date",
    );
  if (slug === "true-or-false")
    need(
      c.answer === "True" || c.answer === "False",
      "answer must be True or False",
    );
  if (["closest-guess-wins", "higher-or-lower"].includes(slug)) {
    fields("unit", "explanation");
    if (c.source !== undefined)
      need(
        hasSource(c) && reviewed(c.reviewed),
        "missing HTTPS source or review date",
      );
    else
      need(
        c.verification === "calculation",
        "quantities require a reviewed source or a documented calculation",
      );
    if (slug === "higher-or-lower") {
      fields("left");
      need(
        Number.isFinite(c.a) && Number.isFinite(c.b),
        "missing numeric comparison values",
      );
    } else need(Number.isFinite(c.value), "missing numerical answer");
  }
  return errors;
}

interface Inventory {
  number: number;
  name: string;
  slug: string;
  engine: string;
  entries: number;
  distinctEntries: number;
  distinctText: number;
  groups: Record<string, number>;
}
const contentSettings: Record<string, Record<string, number>> = {
  "would-you-rather": { Everyday: 1, Imaginary: 1 },
  "truth-or-dare": { Truth: 20, Dare: 20 },
  "tongue-twister-showdown": { "Warm-up": 1, Tricky: 1 },
};

export function auditContent() {
  const inventory: Inventory[] = [];
  const issues: string[] = [];
  const expected = Array.from(
    readFileSync(resolve("docs/product-spec.md"), "utf8").matchAll(
      /^(\d+)\. ([^:\n]+):/gm,
    ),
    (m) => m[2],
  );
  if (expected.length !== 80)
    issues.push("The saved product brief must list 80 games");
  if (games.length !== expected.length)
    issues.push("Wrong registry length: " + games.length);
  const ids = new Set<string>(),
    slugs = new Set<string>(),
    names = new Set<string>(),
    numbers = new Set<number>();
  for (const g of games) {
    const problem = (message: string) => issues.push(g.slug + ": " + message);
    if (numbers.has(g.number) || slugs.has(g.slug) || names.has(g.name))
      problem("duplicate game number, slug or name");
    slugs.add(g.slug);
    numbers.add(g.number);
    names.add(g.name);
    if (expected[g.number - 1] !== g.name)
      problem("mismatched number and title from product spec");
    if (
      !isSlug(g.slug) ||
      !nonempty(g.description) ||
      !categories.includes(g.category) ||
      !nonempty(g.engine) ||
      !list(g.rules, 1, 25)
    )
      problem("invalid registry metadata");
    if (!list(g.settings, 0, 32)) problem("empty or duplicate setting label");
    if (
      !Number.isInteger(g.min) ||
      g.min < 1 ||
      !g.players.every(Number.isInteger) ||
      g.players[0] < g.min ||
      g.players[1] < g.players[0]
    )
      problem("invalid player constraints");
    if (
      !["None", "Paper and pens"].includes(g.equipment) ||
      typeof g.pass !== "boolean"
    )
      problem("invalid equipment or passing metadata");
    const sources = Object.values(packBanks).filter((pack) =>
      Object.hasOwn(pack, g.slug),
    );
    if (sources.length !== (procedural.has(g.slug) ? 0 : 1))
      problem("invalid content mapping");
    const deck = sources[0]?.[g.slug] ?? [];
    const fingerprints = new Set<string>(),
      texts = new Set<string>(),
      groups: Record<string, number> = {};
    for (const card of deck) {
      for (const issue of inspectCard(g.slug, card))
        problem((card.id || "(no ID)") + ": " + issue);
      if (ids.has(card.id)) problem("duplicate entry ID " + card.id);
      ids.add(card.id);
      if (nonempty(card.text)) texts.add(normalize(card.text));
      // Keep structured prompts together: a letter can appear twice with genuinely different categories.
      const playable = Object.entries(card)
        .filter(
          ([key]) =>
            ![
              "id",
              "sourceId",
              "reviewed",
              "source",
              "explanation",
              "group",
              "verification",
            ].includes(key),
        )
        .sort(([a], [b]) => a.localeCompare(b));
      const fingerprint = normalize(JSON.stringify(playable));
      if (fingerprints.has(fingerprint))
        problem("duplicate playable entry " + card.id);
      fingerprints.add(fingerprint);
      if (nonempty(card.group))
        groups[card.group] = (groups[card.group] ?? 0) + 1;
      if (
        g.slug in contentSettings &&
        (!nonempty(card.group) || !(card.group in contentSettings[g.slug]))
      )
        problem(card.id + ": missing or invalid content group");
    }
    const required = procedural.has(g.slug)
      ? 0
      : featuredNumbers.includes(g.number)
        ? 40
        : 20;
    if (fingerprints.size < required)
      problem(
        "requires " +
          required +
          " distinct entries; found " +
          fingerprints.size,
      );
    for (const [setting, min] of Object.entries(contentSettings[g.slug] ?? {}))
      if ((groups[setting] ?? 0) < min)
        problem("setting " + setting + " requires " + min + " entries");
    inventory.push({
      number: g.number,
      name: g.name,
      slug: g.slug,
      engine: g.engine,
      entries: deck.length,
      distinctEntries: fingerprints.size,
      distinctText: texts.size,
      groups,
    });
  }
  for (const [pack, decks] of Object.entries(packBanks))
    for (const slug of Object.keys(decks))
      if (!slugs.has(slug)) issues.push(pack + ": unknown game bank " + slug);
  if (
    new Set(featuredNumbers).size !== 8 ||
    featuredNumbers.some((n) => !numbers.has(n))
  )
    issues.push("invalid featured mapping");
  return {
    games: games.length,
    entries: inventory.reduce((n, row) => n + row.entries, 0),
    proceduralGames: inventory.filter((x) => procedural.has(x.slug)).length,
    issues,
    inventory,
  };
}
