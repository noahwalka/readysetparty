export const ratings = ["G", "PG", "PG-13", "R"] as const;
export type Rating = (typeof ratings)[number];
export type PublicRating = Exclude<Rating, "R">;
export function isRating(value: unknown): value is Rating {
  return ratings.some((r) => r === value);
}
export const ratingInfo = {
  G: {
    title: "Everyone",
    description: "Wholesome questions and challenges for the whole family.",
  },
  PG: {
    title: "Playful",
    description:
      "Silly humor, small confessions, and mildly embarrassing moments.",
  },
  "PG-13": {
    title: "Spicy",
    description: "Crushes, awkward dates, and a little stronger language.",
  },
  R: {
    title: "After Dark",
    description:
      "Adult humor, candid relationships, and stronger language. Ages 18+.",
  },
} satisfies Record<Rating, { title: string; description: string }>;
