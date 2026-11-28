import type { Entry } from "@/lib/types";
import type { Rating } from "@/lib/ratings";
type Table = {
  clues: string;
  scenes: string;
  delivery: string;
  impressions: string;
};
export function ensembleTier(
  rating: Rating,
  table: Table,
): Record<string, Entry[]> {
  function read(
    slug: string,
    rows: string,
    fields: (v: string[]) => Partial<Entry> = () => ({}),
  ) {
    return rows
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((r, i) => {
        const [text, ...data] = r
          .trim()
          .split("|")
          .map((value) => value.trim());
        return {
          id: `${slug}-ensemble-${rating.toLowerCase()}-${i + 1}`,
          text,
          ...(["odd-word-out", "forbidden-clues"].includes(slug)
            ? { sourceId: `ensemble-pair-${rating.toLowerCase()}-${i + 1}` }
            : {}),
          ...fields(data),
        };
      });
  }
  return {
    "forbidden-clues": read("forbidden-clues", table.clues, ([, a, b, c]) => ({
      forbidden: [a, b, c],
    })),
    "odd-word-out": read("odd-word-out", table.clues, ([alternate]) => ({
      alternate,
    })),
    "reverse-charades": read("reverse-charades", table.scenes),
    "emotion-switch": read("emotion-switch", table.delivery, ([emotion]) => ({
      emotion,
    })),
    "impression-guess": read("impression-guess", table.impressions),
  };
}
