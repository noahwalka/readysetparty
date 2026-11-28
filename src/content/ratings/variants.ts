import type { Entry } from "@/lib/types";
import type { Rating } from "@/lib/ratings";

type Rule = {
  pack: "acting" | "words" | "private" | "people";
  source: string;
  transform?: (card: Entry, index: number) => Partial<Entry>;
};
const pair = (card: Entry) => [card.text, ...(card.parts as string[])];
const ballot = (card: Entry) => ({
  text: "Which would you choose?",
  options: pair(card),
});
function interview(card: Entry) {
  const experience = card.text.replace(/[.?!]$/, "");
  // An experience written in the first person needs to keep the original
  // speaker: "Have you ever lost my keys?" asks about the wrong person.
  if (
    /\b(?:I|me|my|myself|mine|we|our|ours|ourselves|us)\b/i.test(experience)
  ) {
    const quotation = experience.replaceAll("“", "‘").replaceAll("”", "’");
    return { text: "Is this true for you? “I’ve " + quotation + ".”" };
  }
  return { text: "Have you ever " + experience + "?" };
}
// These games can reuse an actual target, dilemma or category. Each row still
// has the exact shape its engine needs; no strings are multiplied into new topics.
export const variantRules: Record<string, Rule> = {
  "majority-wins": {
    pack: "people",
    source: "this-or-that",
    transform: ballot,
  },
  "minority-wins": {
    pack: "people",
    source: "would-you-rather",
    transform: ballot,
  },
  "think-alike": { pack: "people", source: "name-five" },
  "predict-my-ranking": {
    pack: "people",
    source: "rank-it",
    transform: (c) => ({
      text: "How would you put these three in order?",
      options: pair(c).slice(0, 3),
    }),
  },
  "guess-the-group-split": {
    pack: "people",
    source: "never-have-i-ever",
    transform: interview,
  },
  "forehead-guess": { pack: "acting", source: "guess-the-word" },
  "one-word-clues": { pack: "acting", source: "20-questions" },
  "telephone-charades": { pack: "acting", source: "charades" },
  "gibberish-interpreter": {
    pack: "acting",
    source: "excuse-me",
    transform: (c) => ({
      text: c.text.replace(/^Explain how this happened on your watch:\s*/i, ""),
    }),
  },
  telephone: { pack: "acting", source: "dont-laugh" },
  "word-bomb": { pack: "words", source: "categories" },
  "dont-say-yes-or-no": {
    pack: "words",
    source: "never-have-i-ever",
    transform: interview,
  },
  "forbidden-letter": {
    pack: "words",
    source: "overrated-or-underrated",
    transform: (c, i) => ({
      text: c.text,
      extra: "TMLSBPDF"[i % 8],
    }),
  },
  "no-um-allowed": {
    pack: "words",
    source: "defend-the-ridiculous",
    transform: (c) => ({
      text: "Argue for or against this opinion. " + c.text,
    }),
  },
  "true-story-or-fake": {
    pack: "private",
    source: "two-truths-and-a-lie",
    transform: (c) => ({ text: c.text }),
  },
};
const mild: Record<string, number[]> = {
  "dont-say-yes-or-no": [3],
  "telephone-charades": [4, 13],
  "think-alike": [5],
  "guess-the-group-split": [8],
};
function sameCard(c: Entry) {
  return JSON.stringify([c.text, c.options, c.extra])
    .toLowerCase()
    .replace(/\s+/g, " ");
}
export function adaptTier(
  slug: string,
  rating: Rating,
  source: Entry[],
  originals: Entry[],
) {
  const rule = variantRules[slug];
  const legacy = originals.filter(
    (_, i) => rating === ((mild[slug] || []).includes(i + 1) ? "PG" : "G"),
  );
  const used = new Set(originals.map(sameCard));
  const result = [...legacy];
  source.forEach((card, index) => {
    const fields = rule.transform
      ? rule.transform(card, index)
      : { text: card.text };
    const candidate: Entry = {
      id: slug + "-from-" + card.id,
      sourceId: card.sourceId || card.id,
      text: card.text,
      ...fields,
    };
    const signature = sameCard(candidate);
    if (!used.has(signature)) {
      used.add(signature);
      result.push(candidate);
    }
  });
  return result;
}
