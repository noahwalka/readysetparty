import type { Entry } from "@/lib/types";
import type { Rating } from "@/lib/ratings";

// Each line is a hand-authored story world or interview subject. Related games use
// different facets of the same premise, without expanding permutations into cards.
export function creativeDeck(rating: Rating, stories: string, ideas: string) {
  const decks: Record<string, Entry[]> = {};
  const add = (
    sourceId: string,
    slug: string,
    text: string,
    parts: string[] = [],
  ) => {
    const deck = (decks[slug] ??= []);
    deck.push({
      id: `creative-${slug}-${rating}-${deck.length + 1}`,
      text,
      parts,
      sourceId,
    });
  };
  for (const [index, row] of stories.trim().split("\n").entries()) {
    const sourceId = `creative-scene-${rating}-${index + 1}`;
    const [title, genre, twist, roles, opening] = row.split("|");
    if (!opening || !roles || !twist || !title || !genre)
      throw Error("Incomplete creative scene");
    add(sourceId, "fake-movie-trailer", title, [genre]);
    add(sourceId, "story-curveball", twist);
    add(
      sourceId,
      "excuse-me",
      `Explain how this happened on your watch: ${twist}`,
    );
    add(
      sourceId,
      "questions-only",
      `${roles} meet to discuss what happened. ${twist}`,
    );
    add(sourceId, "one-word-story", opening);
  }
  for (const [index, row] of ideas.trim().split("\n").entries()) {
    const sourceId = `creative-idea-${rating}-${index + 1}`;
    const [invention, subject, role, forbidden, questions] = row.split("|");
    if (
      !questions?.includes("?") ||
      forbidden.split(",").length !== 3 ||
      !subject ||
      !invention ||
      !role
    )
      throw Error("Incomplete creative interview");
    add(sourceId, "pitch-this", invention);
    add(sourceId, "instant-expert", subject);
    add(sourceId, "forbidden-word-interview", role, [forbidden, questions]);
  }
  return decks;
}
