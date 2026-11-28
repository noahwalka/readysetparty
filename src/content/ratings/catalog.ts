import { applyEdition } from "@/content/editions/apply";
import { publicEditions } from "@/content/editions/public";
import type { Entry } from "@/lib/types";
import type { PublicRating } from "@/lib/ratings";
import { publicDecks as social } from "./social";
import { publicDecks as choices } from "./choices";
import { publicDecks as creative } from "./creative";
import { publicDecks as people } from "./people";
import { publicDecks as acting } from "./acting";
import { publicDecks as words } from "./words";
import { publicDecks as bluffing } from "./private";
import { publicDecks as quiz } from "./quiz";
import { publicDecks as events } from "./events";
import { publicExtras } from "./ensemble";
import { variantRules, adaptTier } from "./variants";
import { banks as peopleLegacy } from "@/packs/people/content";
import { banks as actingLegacy } from "@/packs/acting/content";
import { banks as wordsLegacy } from "@/packs/words/content";
import { banks as privateLegacy } from "@/packs/private/content";
const legacy = {
  acting: actingLegacy,
  people: peopleLegacy,
  words: wordsLegacy,
  private: privateLegacy,
};
type Bank = Record<string, Record<PublicRating, Entry[]>>;
export const publicPacks: Record<string, Bank> = {
  social: { ...social, ...choices, ...creative },
  people: { ...people, "draft-your-crew": events["draft-your-crew"] },
  acting: { ...acting, ...publicExtras.acting },
  words: { ...words },
  private: { ...bluffing, ...publicExtras.private, alibi: events.alibi },
  quiz,
};
const lookup = Object.assign({}, ...Object.values(publicPacks)) as Bank;
for (const [slug, rule] of Object.entries(variantRules)) {
  const bank = lookup[rule.source];
  if (!bank) throw Error("Missing source for " + slug);
  const originals = legacy[rule.pack][slug] ?? [];
  publicPacks[rule.pack][slug] = {
    G: adaptTier(slug, "G", bank.G, originals),
    PG: adaptTier(slug, "PG", bank.PG, originals),
    "PG-13": adaptTier(slug, "PG-13", bank["PG-13"], originals),
  };
}

// A shared premise can play differently in its destination game. Apply decisions
// after adaptation so each game and audience receives its own edited turn.
for (const [slug, tiers] of Object.entries(publicEditions)) {
  const bank = Object.values(publicPacks).find((pack) => pack[slug])?.[slug];
  if (!bank) throw Error("Unknown editorial game: " + slug);
  for (const [tier, edition] of Object.entries(tiers)) {
    if (tier !== "G" && tier !== "PG" && tier !== "PG-13")
      throw Error("Unexpected tier in the public editorial catalog.");
    bank[tier] = applyEdition(bank[tier], edition);
  }
}
