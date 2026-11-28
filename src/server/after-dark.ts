import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import manifest from "./decks/after-dark.json";
import { decodeKey, decryptDeck, type SealedDeck } from "./decks/crypt";
export async function readAfterDark(slug: string) {
  const decks: Record<string, SealedDeck> = manifest.decks;
  if (!Object.hasOwn(decks, slug)) throw Error("Unavailable deck");
  const secret =
    process.env.AFTER_DARK_CONTENT_KEY ||
    (await readFile(
      join(process.cwd(), ".party-secrets", "after-dark.key"),
      "utf8",
    ));
  return decryptDeck(slug, decks[slug], decodeKey(secret));
}
