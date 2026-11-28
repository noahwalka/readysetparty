import type { Entry } from "@/lib/types";

/** A replacement is a complete playable card with the original stable ID. */
export interface Edition {
  replace?: Entry[];
  remove?: string[];
  add?: Entry[];
}

export function applyEdition(cards: Entry[], edition?: Edition): Entry[] {
  if (!edition) return cards;
  const changes = new Map<string, Entry | null>();
  for (const card of edition.replace ?? []) changes.set(card.id, card);
  for (const id of edition.remove ?? []) changes.set(id, null);
  if (
    changes.size !==
    (edition.replace?.length ?? 0) + (edition.remove?.length ?? 0)
  )
    throw Error("An editorial slot received more than one decision.");
  const result: Entry[] = [];
  for (const card of cards) {
    const change = changes.get(card.id);
    if (change === undefined) result.push(card);
    else {
      if (change !== null) result.push(change);
      changes.delete(card.id);
    }
  }
  if (changes.size)
    throw Error("An editorial change refers to a missing source card.");
  result.push(...(edition.add ?? []));
  if (new Set(result.map((card) => card.id)).size !== result.length)
    throw Error("An editorial addition reuses a card ID.");
  return result;
}
