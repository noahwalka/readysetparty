import { banks, type SocialCard } from "@/packs/social/content";
import type { PublicRating } from "@/lib/ratings";
import { choiceCards } from "./choices-format";
import { ratedSlugs } from "@/packs/social/choices-rating-support";
import * as opinions from "./choices-data/opinions";
import * as rankings from "./choices-data/rankings";
import * as deals from "./choices-data/deals";
import * as eliminations from "./choices-data/eliminations";
import * as defenses from "./choices-data/defenses";
import * as situations from "./choices-data/situations";
const sources = [opinions, rankings, deals, eliminations, defenses, situations];
export const publicDecks: Record<
  string,
  Record<PublicRating, SocialCard[]>
> = Object.fromEntries(
  ratedSlugs.map((slug, i) => {
    const { everyone, playful, spicy } = sources[i];
    // The six original banks contain family-friendly objects, choices and whimsical scenarios.
    return [
      slug,
      {
        G: [...banks[slug], ...choiceCards(slug, "G", everyone)],
        PG: choiceCards(slug, "PG", playful),
        "PG-13": choiceCards(slug, "PG-13", spicy),
      },
    ];
  }),
);
