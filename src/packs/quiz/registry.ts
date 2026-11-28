import type { Game } from "@/lib/types";

type Definition = Pick<
  Game,
  "number" | "name" | "slug" | "description" | "engine" | "rules" | "settings"
>;
const definitions: Definition[] = [
  {
    number: 67,
    name: "Party Trivia",
    slug: "party-trivia",
    description:
      "Take a team trip from capital cities to the outer solar system.",
    engine: "quiz",
    settings: ["Team scoring"],
    rules: [
      "Read the question aloud. Teams take turns giving one final answer before anyone taps Reveal answer.",
      "Give one point for a correct answer if keeping score. Alternate which team answers first. Finish at any time; equal totals share the win.",
    ],
  },
  {
    number: 68,
    name: "True or False",
    slug: "true-or-false",
    description: "Fact or fiction? Commit to a verdict before the explanation.",
    engine: "quiz",
    settings: [],
    rules: [
      "Read the statement. Take turns choosing True or False after everyone has decided aloud.",
      "Check the explanation and move on. Play for as many rounds as you like; no scores are needed.",
    ],
  },
  {
    number: 69,
    name: "Closest Guess Wins",
    slug: "closest-guess-wins",
    description: "Call your number. Even an educated guess can take the round.",
    engine: "numeric quiz",
    settings: ["Player names"],
    rules: [
      "Each player gives one number in the unit shown. The host enters all guesses before revealing the answer.",
      "Smallest absolute difference wins one point; everyone tied for closest scores. Use Edit guesses to correct a round. Highest total wins when you stop; tied leaders share the win.",
    ],
  },
  {
    number: 70,
    name: "Higher or Lower",
    slug: "higher-or-lower",
    description: "Size up two quantities and decide which way the numbers go.",
    engine: "comparison quiz",
    settings: [],
    rules: [
      "Compare the second quantity to the first using the unit shown. Take turns picking Higher, Lower or Equal.",
      "Check both values and the explanation. Pass the next decision to another player. End whenever the group likes.",
    ],
  },
  {
    number: 71,
    name: "Emoji Puzzles",
    slug: "emoji-puzzles",
    description:
      "Turn a line of tiny pictures into a phrase, food or activity.",
    engine: "quiz",
    settings: [],
    rules: [
      "Look at the emoji and their category together. Let everyone offer one interpretation aloud.",
      "Reveal the intended answer. Accept the alternatives listed or another explanation everyone agrees fits. Stop after any round.",
    ],
  },
  {
    number: 72,
    name: "Riddle Race",
    slug: "riddle-race",
    description: "Race to put a name to the object hiding behind each clue.",
    engine: "quiz",
    settings: ["Optional timer", "Team scoring"],
    rules: [
      "Read the riddle aloud. Start the optional 30-second clock for a speed round. Only the first answer from each team counts.",
      "Reveal the solution. If keeping score, give one point to the first correct team; simultaneous correct answers each score. Finish whenever you like and share ties.",
    ],
  },
  {
    number: 73,
    name: "Memory Flash",
    slug: "memory-flash",
    description: "Study the words, then rebuild the list from memory.",
    engine: "memory recall",
    settings: [],
    rules: [
      "Choose one rememberer, or work together. Study six different words for eight seconds. When the list disappears, enter the words you remember.",
      "Order and capitalization do not matter. Each distinct correct item earns one point for this round. Take turns with a fresh list; stop after any round.",
    ],
  },
  {
    number: 74,
    name: "What's Missing?",
    slug: "whats-missing",
    description: "Six items return as five. Spot the one that slipped away.",
    engine: "missing item",
    settings: [],
    rules: [
      "Study six items for eight seconds. After a short blank pause, five return in their original order.",
      "Name the missing item, then check the answer. Switch guessers and play a fresh list. A correct guess wins the round; stop when ready.",
    ],
  },
  {
    number: 75,
    name: "20 Questions",
    slug: "20-questions",
    description:
      "One secret target. Twenty yes-or-no questions to narrow it down.",
    engine: "private guessing",
    settings: [],
    rules: [
      "Choose one answerer and pass them the device. They privately reveal the target, then hide it and pass the phone back.",
      "Everyone else takes turns asking yes-or-no questions. Count every question, including direct guesses. Mark Solved on a correct guess or Failed if time is called. After question 20, mark the final outcome and reveal.",
      "Rotate answerers for the next round. Refreshing resets this private game.",
    ],
  },
];
export const games: Game[] = definitions.map((g) => ({
  ...g,
  category: "Puzzles",
  min: [69, 75].includes(g.number) ? 2 : 1,
  players: [2, g.number === 69 ? 12 : 8],
  equipment: "None",
  pass: g.number === 75,
}));
