import { applyUnratedEditions } from "@/content/editions/unrated";
import type { Entry } from "@/lib/types";
import { banks as lines } from "./banks";

export interface SocialCard extends Entry {
  parts: string[];
  group?: string;
}
function groupFor(slug: string, index: number) {
  if (slug === "would-you-rather") return index < 20 ? "Everyday" : "Imaginary";
  if (slug === "truth-or-dare") return index < 20 ? "Truth" : "Dare";
  if (slug === "tongue-twister-showdown")
    return index < 10 ? "Warm-up" : "Tricky";
}
const originalBanks: Record<string, SocialCard[]> = Object.fromEntries(
  Object.entries(lines).map(([slug, bank]) => [
    slug,
    bank.split("\n").map((row, i) => {
      const [text, ...parts] = row.split("|");
      return { id: `${slug}-${i + 1}`, text, parts, group: groupFor(slug, i) };
    }),
  ]),
);

export const banks = applyUnratedEditions(originalBanks);
