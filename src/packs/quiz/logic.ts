import { shuffle } from "../../lib/play";

export function parseGuess(text: string): number | null {
  const raw = text.trim();
  if (!/^[+-]?(?:\d+(?:\.\d{0,3})?|\.\d{1,3})$/.test(raw)) return null;
  const value = Number(raw);
  return Math.abs(value) <= 1e9 ? value : null;
}

export function closest(guesses: number[], target: number) {
  // Score integer thousandths so 1.4 and 1.6 are exactly tied around 1.5.
  const units = Math.round(target * 1000);
  const differences = guesses.map(
    (n) => Math.abs(Math.round(n * 1000) - units) / 1000,
  );
  const best = Math.min(...differences);
  return differences.map((difference) => ({
    difference,
    point: difference === best ? 1 : 0,
  }));
}

export function verdict(a: number, b: number) {
  return b === a ? "Equal" : b > a ? "Higher" : "Lower";
}

const normalized = (word: string) => word.trim().toLowerCase();
export function recall(stimuli: string[], input: string) {
  const responses = new Set(
    input
      .split(/[,;\n]+/)
      .map(normalized)
      .filter(Boolean),
  );
  return stimuli.filter((word) => responses.has(normalized(word)));
}

export function memoryRounds(bank: string[], random = Math.random) {
  const words = shuffle([...new Set(bank)], random);
  const rounds: string[][] = [];
  for (let i = 0; i + 6 <= words.length; i += 6)
    rounds.push(words.slice(i, i + 6));
  return rounds;
}

export function removeOne(items: string[], random = Math.random) {
  const index = Math.floor(random() * items.length);
  return {
    missing: items[index],
    remaining: items.filter((_, i) => i !== index),
  };
}
