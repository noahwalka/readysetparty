import data from "./rated.json";
import type { PublicRating } from "@/lib/ratings";
import type { Edition } from "./apply";

export const publicEditions: Record<
  string,
  Partial<Record<PublicRating, Edition>>
> = data;
