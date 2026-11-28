export function shuffle<T>(items: readonly T[], random = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
export const remainingMs = (deadline: number, now = Date.now()) =>
  Math.max(0, deadline - now);
export function validateNames(names: string[], min: number, max: number) {
  if (names.length < min || names.length > max)
    return `Choose between ${min} and ${max} players.`;
  if (names.some((n) => !n.trim() || n.trim().length > 32))
    return "Give each player a name of 1–32 characters.";
  if (new Set(names.map((n) => n.trim().toLowerCase())).size !== names.length)
    return "Give each player a different name.";
  return "";
}
