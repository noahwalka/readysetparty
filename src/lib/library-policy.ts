import { isGameSlug } from "./auth-policy";

export type GameLibrary = {
  favorites: string[];
  history: { slug: string; lastPlayedAt: string }[];
};

const gameLimit = 80;

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isPlayTime(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)) return false;
  const timestamp = Date.parse(value);
  return (
    Number.isFinite(timestamp) &&
    timestamp >= 0 &&
    timestamp <= Date.now() + 300_000 &&
    new Date(timestamp).toISOString() === value
  );
}

export function parseGameLibrary(value: unknown, allowRemovedGames = false): GameLibrary | null {
  if (!record(value)) return null;
  const { favorites, history } = value;
  if (
    !Array.isArray(favorites) || favorites.length > gameLimit ||
    !Array.isArray(history) || history.length > gameLimit
  ) return null;

  const saved = new Set<string>();
  for (const slug of favorites) {
    if (isGameSlug(slug)) saved.add(slug);
    else if (!allowRemovedGames || typeof slug !== "string") return null;
  }
  const plays = new Map<string, string>();
  for (const entry of history) {
    if (!record(entry) || !isPlayTime(entry.lastPlayedAt)) return null;
    if (!isGameSlug(entry.slug)) {
      if (!allowRemovedGames || typeof entry.slug !== "string") return null;
      continue;
    }
    const existing = plays.get(entry.slug);
    if (!existing || entry.lastPlayedAt > existing) plays.set(entry.slug, entry.lastPlayedAt);
  }
  return {
    favorites: [...saved],
    history: [...plays]
      .map(([slug, lastPlayedAt]) => ({ slug, lastPlayedAt }))
      .sort((a, b) => b.lastPlayedAt.localeCompare(a.lastPlayedAt) || a.slug.localeCompare(b.slug)),
  };
}
