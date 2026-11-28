import "server-only";
import catalog from "./decks/after-dark.json";
import type { Entry } from "@/lib/types";

export function readAfterDark(slug: string): Entry[] {
  const decks: Record<string, Entry[]> = catalog.decks;
  if (!Object.hasOwn(decks, slug)) throw Error("Unavailable After Dark deck.");
  return decks[slug];
}
