import { games } from "./registry";

export type Account = { id: string; email: string; displayName: string };

const slugs = new Set(games.map((game) => game.slug));
const accountReturns = new Set(["/", "/account", "/games", "/favorites", "/history"]);

export function isGameSlug(value: unknown): value is string {
  return typeof value === "string" && slugs.has(value);
}

export function safeReturn(value: unknown) {
  if (typeof value !== "string") return "/account";
  if (accountReturns.has(value)) return value;
  const match = /^\/games\/([a-z0-9-]+)$/.exec(value);
  return match && isGameSlug(match[1]) ? value : "/account";
}

export function validEmail(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  );
}

export function profileName(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed && trimmed.length <= 80 && !/\p{Cc}/u.test(trimmed)
    ? trimmed
    : undefined;
}

export function accountFromChecks(
  user: {
    id: string;
    email?: string;
    email_confirmed_at?: string;
    user_metadata?: Record<string, unknown>;
  },
  state: unknown,
): Account | null {
  if (!state || typeof state !== "object" || !user.email_confirmed_at || !user.email) return null;
  const row = state as Record<string, unknown>;
  if (row.id !== user.id || row.email !== user.email || row.verified !== true) return null;
  const profile = user.user_metadata;
  const displayName =
    profileName(profile?.display_name) ??
    profileName(profile?.full_name) ??
    profileName(profile?.name) ??
    user.email.split("@")[0].slice(0, 80);
  return { id: user.id, email: user.email, displayName };
}
