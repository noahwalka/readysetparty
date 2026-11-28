import type { Entry } from "@/lib/types";
import type { PublicRating } from "@/lib/ratings";
import { banks } from "@/packs/social/content";
import { ratedSlugs } from "@/packs/social/creative-rating-support";
import { creativeDeck } from "./creative/format";
import { stories as gs, ideas as gi } from "./creative/everyone";
import { stories as ps, ideas as pi } from "./creative/playful";
import { stories as ts, ideas as ti } from "./creative/spicy";
const g = creativeDeck("G", gs, gi),
  pg = creativeDeck("PG", ps, pi),
  teen = creativeDeck("PG-13", ts, ti);
export const publicDecks: Record<
  string,
  Record<PublicRating, Entry[]>
> = Object.fromEntries(
  ratedSlugs.map((slug) => [
    slug,
    { G: [...banks[slug], ...g[slug]], PG: pg[slug], "PG-13": teen[slug] },
  ]),
);
