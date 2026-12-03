import type { Rating } from "./ratings";
import type { Category, Game } from "./types";

export const categories: Category[] = [
  "Conversation",
  "People",
  "Word games",
  "Acting",
  "Creative",
  "Bluffing",
  "Puzzles",
  "Group games",
];

export interface GameSearchFilters {
  text: string;
  category: Category | "";
  players: number;
  rating: Rating | "";
}

type ParsedSearch = { text: string } & Partial<{
  category: Category;
  players: number;
  rating: Rating;
}>;

function normalize(text: string) {
  return text
    .normalize("NFKD")
    .toLowerCase()
    .replace(/\p{M}|['‘’ʼ]/gu, "")
    .replace(/&/g, " and ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

const smallNumbers =
  "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(
    " ",
  );
const tens = "twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const countWords = `\\d+|(?:${tens.join("|")})(?: (?:${smallNumbers.slice(0, 9).join("|")}))?|${smallNumbers.join("|")}`;
const playerCount = new RegExp(
  `(?:^| )(?:(?:for|with) )?(?:the )?(${countWords}) (?:players?|people|persons?)(?= |$)`,
  "g",
);
const unqualifiedNumber = new RegExp(`^(?:${countWords})$`);

function numberFromWords(value: string) {
  if (/^\d+$/.test(value)) return Number(value);
  const [first, second] = value.split(" ");
  const tensIndex = tens.indexOf(first);
  if (tensIndex === -1) return smallNumbers.indexOf(first) + 1;
  return (tensIndex + 2) * 10 + (smallNumbers.indexOf(second) + 1);
}

const categoryPhrases = new Map<string, Category>();
for (const category of categories) {
  const name = normalize(category);
  const stem = name === "puzzles" ? "puzzle" : name.replace(/ games$/, "");
  categoryPhrases.set(`${stem} game`, category);
  categoryPhrases.set(`${stem} games`, category);
}
const categoryRequest = new RegExp(
  `(?:^| )(?:(?:for|with|category) )?(?:(?:the|an?) )?(${[...categoryPhrases.keys()].join("|")})(?= |$)`,
  "g",
);
const ratingRequest =
  /(?:^| )(?:(?:for|with) )?(?:(?:an?|the) )?(?:(?:rated|ratings?(?: of)?) )?(pg13|pg 13(?! (?:players?|people|persons?)(?= |$))|pg|g|r|after dark)(?: rated| rating)?(?= |$)/g;
const conversationalOpening =
  /^(?:please )?(?:(?:can|could|would) you )?(?:(?:give|show|find|get) me|i(?: am|m) looking for|i(?: would|d) like|i want|i need)(?: (?:some|any|all)(?: the)?)?(?: |$)/;

export function parseGameSearch(query: string): ParsedSearch {
  const parsed: ParsedSearch = { text: "" };
  const normalized = normalize(query.replace(/\bpg\s*[-‐‑‒–—−]\s*13\b/gi, "pg13"));
  let text = normalized
    .replace(conversationalOpening, "")
    .replace(/(?:^| )please$/, "");
  text = text.replace(ratingRequest, (_, value: string) => {
    const code = value.replaceAll(" ", "");
    if (code === "pg13") parsed.rating = "PG-13";
    else if (code === "pg") parsed.rating = "PG";
    else parsed.rating = code === "g" ? "G" : "R";
    return " ";
  });
  text = normalize(text).replace(playerCount, (match, value: string) => {
    const count = numberFromWords(value);
    if (!Number.isSafeInteger(count) || count < 1) return match;
    parsed.players = count;
    return " ";
  });
  text = normalize(text).replace(categoryRequest, (_, phrase: string) => {
    parsed.category = categoryPhrases.get(phrase);
    return " ";
  });
  text = normalize(text);

  // Bare labels work on their own without consuming a title like Emoji Puzzles.
  const category = categories.find(
    (category) =>
      normalize(category) === text.replace(/^(?:category )?(?:the )?/, ""),
  );
  if (category) {
    parsed.category = category;
    text = "";
  }
  if (parsed.category || parsed.players || parsed.rating) {
    text = text.replace(/^(?:(?:and|with|for) )+|(?: (?:and|with|for))+$/g, "");
    if (
      /^(?:(?:an?|the|any|some|party) )*games?$|^(?:and|with|for)$/.test(text) ||
      (parsed.category &&
        conversationalOpening.test(normalized) &&
        unqualifiedNumber.test(text))
    ) {
      text = "";
    }
  }
  parsed.text = text;
  return parsed;
}

export function hasUnsupportedCardCategory(text: string) {
  return /(?:^| )card games?(?= |$)/.test(normalize(text));
}

type SearchableGame = Pick<Game, "slug" | "name" | "description" | "category"> & {
  min?: number;
  players?: readonly [number, number];
  availableRatings?: readonly Rating[];
};

function supportsPlayerCount(game: SearchableGame, count: number) {
  if (count === 0) return true;
  if (!Number.isSafeInteger(count) || count < 1 || !game.players) return false;
  const [min, max] = game.players;
  return (
    Number.isInteger(min) &&
    Number.isInteger(max) &&
    min >= 1 &&
    count >= Math.max(min, game.min ?? min) &&
    count <= max
  );
}

function textRank(game: SearchableGame, query: string, terms: string[]) {
  if (!query) return 1;
  const name = normalize(game.name);
  if (name === query) return 3;
  if (name.includes(query)) return 2;
  const fields = [
    name,
    normalize(game.description),
    normalize(game.category),
    normalize(game.slug),
  ];
  return terms.every((term) => fields.some((field) => field.includes(term)))
    ? 1
    : 0;
}

export function searchGames<T extends SearchableGame>(
  list: readonly T[],
  { text, category, players, rating }: GameSearchFilters,
): T[] {
  if (hasUnsupportedCardCategory(text)) return [];
  const query = normalize(text);
  const terms = query.split(" ");
  return list
    .filter(
      (game) =>
        (!category || game.category === category) &&
        supportsPlayerCount(game, players) &&
        (!rating || game.availableRatings?.includes(rating)),
    )
    .map((game) => ({ game, rank: textRank(game, query, terms) }))
    .filter(({ rank }) => rank > 0)
    .sort((a, b) => b.rank - a.rank)
    .map(({ game }) => game);
}
