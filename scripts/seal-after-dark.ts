import { createCipheriv, randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile, rename, access } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import {
  decodeKey,
  decryptDeck,
  type SealedDeck,
} from "../src/server/decks/crypt";
import { variantRules, adaptTier } from "../src/content/ratings/variants";
import { games } from "../src/lib/registry";
import type { Entry } from "../src/lib/types";
import { applyEdition, type Edition } from "../src/content/editions/apply";

async function run() {
  const packs = [
    "social",
    "people",
    "words",
    "acting",
    "private",
    "quiz",
    "choices",
    "creative",
    "ensemble",
    "events",
  ];
  const source: Record<string, Entry[]> = {};
  for (const pack of packs) {
    const filename = resolve("private-decks", pack + ".ts");
    await access(filename);
    const mod = await import(pathToFileURL(filename).href);
    for (const [slug, entries] of Object.entries(
      mod.adultDecks as Record<string, Entry[]>,
    )) {
      if (
        source[slug] ||
        !games.some((g) => g.slug === slug && g.availableRatings.includes("R"))
      )
        throw Error("Unexpected or duplicate protected bank: " + slug);
      source[slug] = entries;
    }
  }
  for (const [slug, rule] of Object.entries(variantRules)) {
    if (!source[rule.source]) throw Error("Missing source for " + slug);
    source[slug] = adaptTier(slug, "R", source[rule.source], []);
  }
  const editionsPath = resolve("private-decks/editions.json");
  const archivePath = resolve("src/server/decks/after-dark.json");
  if (process.argv.includes("--restore-editions")) {
    // An owner with the deployed key and base source packs can recover the
    // editable differences from Git without an extra service or a second key.
    const encoded =
      process.env.AFTER_DARK_CONTENT_KEY ||
      (await readFile(resolve(".party-secrets/after-dark.key"), "utf8"));
    const key = decodeKey(encoded);
    const archive: { decks: Record<string, SealedDeck> } = JSON.parse(
      await readFile(archivePath, "utf8"),
    );
    const recovered: Record<string, Edition> = {};
    for (const game of games.filter((game) =>
      game.availableRatings.includes("R"),
    )) {
      const slug = game.slug;
      const base = source[slug];
      const live = decryptDeck(slug, archive.decks[slug], key);
      const previous = new Map(base.map((c) => [c.id, c]));
      const liveIds = new Set(live.map((c) => c.id));
      const replace = live.filter(
        (c) =>
          previous.has(c.id) &&
          JSON.stringify(previous.get(c.id)) !== JSON.stringify(c),
      );
      const add = live.filter((c) => !previous.has(c.id));
      const remove = base.filter((c) => !liveIds.has(c.id)).map((c) => c.id);
      if (!replace.length && !add.length && !remove.length) continue;
      const edition: Edition = {};
      if (replace.length) edition.replace = replace;
      if (remove.length) edition.remove = remove;
      if (add.length) edition.add = add;
      if (JSON.stringify(applyEdition(base, edition)) !== JSON.stringify(live))
        throw Error(
          "The restored base pack order does not match the archived edition.",
        );
      recovered[slug] = edition;
    }
    await writeFile(editionsPath, JSON.stringify(recovered, null, 2) + "\n", {
      mode: 0o600,
      flag: "wx",
    });
    console.log(
      "Recovered the private editing file. The encrypted archive is unchanged.",
    );
    return;
  }
  // Protected editorial changes are owner-only authoring inputs, like the source packs.
  const editions: Record<string, Edition> = JSON.parse(
    await readFile(editionsPath, "utf8"),
  );
  for (const [slug, edition] of Object.entries(editions)) {
    if (!source[slug]) throw Error("Unknown protected editorial game.");
    source[slug] = applyEdition(source[slug], edition);
  }
  const needed = games.filter((g) => g.availableRatings.includes("R"));
  const ids = new Set<string>();
  for (const game of needed) {
    if (!source[game.slug]?.length)
      throw Error("Missing After Dark entries for " + game.slug);
    for (const card of source[game.slug]) {
      if (!card.id || !card.text?.trim() || ids.has(card.id))
        throw Error("Malformed protected card or duplicate ID in " + game.slug);
      ids.add(card.id);
    }
  }
  const dir = resolve(".party-secrets");
  const keyPath = join(dir, "after-dark.key");
  let encoded = process.env.AFTER_DARK_CONTENT_KEY;
  if (!encoded) {
    await mkdir(dir, { recursive: true, mode: 0o700 });
    try {
      encoded = await readFile(keyPath, "utf8");
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
      encoded = randomBytes(32).toString("base64");
      await writeFile(keyPath, encoded + "\n", { mode: 0o600, flag: "wx" });
    }
  }
  const key = decodeKey(encoded);
  const decks: Record<string, SealedDeck> = {};
  for (const [slug, cards] of Object.entries(source)) {
    const iv = randomBytes(12);
    const cipher = createCipheriv("aes-256-gcm", key, iv);
    cipher.setAAD(Buffer.from(slug, "utf8"));
    const raw = JSON.stringify(cards);
    const data = Buffer.concat([cipher.update(raw, "utf8"), cipher.final()]);
    const groups: Record<string, number> = {};
    for (const card of cards)
      if (typeof card.group === "string")
        groups[card.group] = (groups[card.group] ?? 0) + 1;
    decks[slug] = {
      count: cards.length,
      groups,
      iv: iv.toString("base64"),
      tag: cipher.getAuthTag().toString("base64"),
      data: data.toString("base64"),
    };
    if (JSON.stringify(decryptDeck(slug, decks[slug], key)) !== raw)
      throw Error("Failed round trip for " + slug);
  }
  const out = archivePath;
  await writeFile(out + ".tmp", JSON.stringify({ version: 1, decks }) + "\n");
  await rename(out + ".tmp", out);
  console.log(
    `Sealed ${ids.size} entries in ${needed.length} protected decks. Back up the content key in your secret manager.`,
  );
}
run().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
