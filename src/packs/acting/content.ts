import { applyUnratedEditions } from "@/content/editions/unrated";
import type { Entry } from "@/lib/types";
import { banks as source, type Clue } from "./banks";

export type ActingCard = Entry & Omit<Clue, "prompt">;
const originalBanks: Record<string, ActingCard[]> = Object.fromEntries(
  Object.entries(source).map(([slug, entries]) => [
    slug,
    entries.map(({ prompt, ...fields }, i) => ({
      id: slug + "-" + (i + 1),
      text: prompt,
      ...fields,
    })),
  ]),
);

export const banks = applyUnratedEditions(originalBanks);
