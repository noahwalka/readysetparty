export type Category =
  | "Conversation"
  | "People"
  | "Word games"
  | "Acting"
  | "Creative"
  | "Bluffing"
  | "Puzzles"
  | "Group games";
export interface Game {
  number: number;
  slug: string;
  name: string;
  description: string;
  category: Category;
  min: number;
  players: [number, number];
  equipment: "None" | "Paper and pens";
  pass: boolean;
  engine: string;
  rules: string[];
  settings: string[];
}
export interface Entry {
  id: string;
  text: string;
  [key: string]: unknown;
}
