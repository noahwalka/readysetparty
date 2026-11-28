export type Vote = "A" | "B";
export function scoreVote(votes: (Vote | null)[], minority: boolean) {
  if (!votes.length || votes.some((v) => v !== "A" && v !== "B"))
    throw new Error("Record one choice per player.");
  const a = votes.filter((v) => v === "A").length;
  const b = votes.length - a;
  const winning =
    a === b || (minority && Math.min(a, b) === 0)
      ? null
      : (minority ? a < b : a > b)
        ? "A"
        : "B";
  return { a, b, winning, points: votes.map((v) => Number(v === winning)) };
}

export function parseCount(value: string, groupSize: number): number | null {
  if (!/^\d+$/.test(value.trim())) return null;
  const count = Number(value);
  return Number.isSafeInteger(count) && count <= groupSize ? count : null;
}
