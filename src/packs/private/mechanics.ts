import { shuffle } from "../../lib/play";

export function dealWords(
  count: number,
  shared: string,
  other: string | undefined,
  random = Math.random,
) {
  if (!Number.isInteger(count) || count < 3)
    throw new Error("At least three players are needed.");
  const outsider = Math.floor(random() * count);
  return {
    outsider,
    assignments: Array.from({ length: count }, (_, index) =>
      index === outsider ? (other ?? null) : shared,
    ),
  };
}

export function outcome(
  accused: number | null,
  outsider: number,
  revote: boolean,
) {
  if (accused === null && !revote) return "revote";
  return accused === outsider ? "group" : "outsider";
}

export function mixAnswers(answers: readonly string[], random = Math.random) {
  return shuffle(
    answers.map((answer, author) => ({ answer, author })),
    random,
  );
}

export function validAnswers(answers: readonly string[], max = 180) {
  return answers.every(
    (answer) => answer.trim().length > 0 && answer.length <= max,
  );
}
