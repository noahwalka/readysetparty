import type { Entry } from "@/lib/types";
import { applyEdition, type Edition } from "./apply";
import data from "./unrated.json";

const editions: Record<string, Edition> = data;
export function applyUnratedEditions<T extends Entry>(
  banks: Record<string, T[]>,
) {
  for (const [slug, cards] of Object.entries(banks)) {
    // Pack-specific fields on replacements are verified by inspectCard in validation.
    if (editions[slug])
      banks[slug] = applyEdition(cards, editions[slug]) as T[];
  }
  return banks;
}
