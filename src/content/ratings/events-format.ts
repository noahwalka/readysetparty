import type { Entry } from "@/lib/types";
import type { Rating } from "@/lib/ratings";

// Each source row is a playable scene followed by its three linked questions or roles.
export function eventRows(slug: "alibi" | "draft-your-crew", rating: Rating, rows: string): Entry[] {
  const field = slug === "alibi" ? "questions" : "options";
  return rows.trim().split("\n").map((row, i) => {
    const [text, ...parts] = row.split("|");
    if (!text || parts.length !== 3 || parts.some(p => !p.trim())) throw new Error("Incomplete event card: " + slug + " #" + (i + 1));
    return { id: slug + "-event-" + rating.toLowerCase() + "-" + (i + 1), text, [field]: parts };
  });
}
