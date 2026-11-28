import { games } from "./registry";
import type { PublicRating } from "./ratings";

export type Account = {
  id: string;
  email: string;
  verified: boolean;
  adult: boolean;
};
export type AccountPreferences = {
  favorites: string[];
  players: number;
  rating: PublicRating;
};
const slugs = new Set(games.map((game) => game.slug));
const adultSlugs = new Set(
  games
    .filter((game) => game.availableRatings.includes("R"))
    .map((game) => game.slug),
);

export function safeReturn(value: unknown): string {
  if (typeof value !== "string") return "/account";
  const match = /^\/games\/([a-z0-9-]+)(\?intent=after-dark)?$/.exec(value);
  if (!match || !slugs.has(match[1])) return "/account";
  const [, slug, intent] = match;
  return "/games/" + slug + (intent && adultSlugs.has(slug) ? intent : "");
}

export function validEmail(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  );
}

export function parsePreferences(
  value: Record<string, unknown>,
): AccountPreferences | null {
  const { favorites, players, rating } = value;
  if (
    !Array.isArray(favorites) ||
    favorites.length > slugs.size ||
    favorites.some((s) => typeof s !== "string" || !slugs.has(s)) ||
    new Set(favorites).size !== favorites.length ||
    typeof players !== "number" ||
    !Number.isInteger(players) ||
    players < 0 ||
    players > 40 ||
    (rating !== "G" && rating !== "PG" && rating !== "PG-13")
  )
    return null;
  return { favorites, players, rating };
}

// No return path ever decides whether the session has access to a protected deck.
export function accountFromChecks(
  user: { id: string; email?: string; email_confirmed_at?: string },
  state: unknown,
): Account | null {
  if (!state || typeof state !== "object" || !user.email) return null;
  const row = state as Record<string, unknown>;
  if (
    row.id !== user.id ||
    row.email !== user.email ||
    typeof row.verified !== "boolean" ||
    typeof row.adult !== "boolean"
  )
    return null;
  const verified = !!user.email_confirmed_at && row.verified;
  return {
    id: user.id,
    email: user.email,
    verified,
    adult: verified && row.adult,
  };
}
