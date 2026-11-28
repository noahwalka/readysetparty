import { authClient, readAccount } from "@/lib/auth-server";
import { parsePreferences } from "@/lib/auth-policy";
import {
  accountJson,
  requestBody,
  signedOut,
  unavailable,
} from "@/lib/account-http";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const client = await authClient();
    if (!client) return unavailable();
    if (!(await readAccount(client))) return signedOut();
    const result = await client.rpc("party_preferences");
    const prefs = result.data && parsePreferences(result.data);
    return result.error || !prefs ? unavailable() : accountJson(prefs);
  } catch {
    return unavailable();
  }
}

export async function PUT(request: Request) {
  const body = await requestBody(request);
  if (body instanceof Response) return body;
  const prefs = parsePreferences(body);
  // Older clients may initialize an untouched profile from the default baseline.
  const expected = body.expected === undefined
    ? { favorites: [], players: 0, rating: "G" }
    : body.expected && typeof body.expected === "object" && !Array.isArray(body.expected)
      ? parsePreferences(body.expected as Record<string, unknown>)
      : null;
  if (!prefs || !expected)
    return accountJson(
      { error: "Choose valid games, group size and a public default rating." },
      400,
    );
  try {
    const client = await authClient();
    if (!client) return unavailable();
    const account = await readAccount(client);
    if (!account) return signedOut();
    if (account.id !== body.ownerId)
      return accountJson(
        { error: "The signed-in account changed. Reload your preferences." },
        409,
      );
    const result = await client.rpc("party_save_preferences", {
      p_favorites: prefs.favorites,
      p_players: prefs.players,
      p_rating: prefs.rating,
      p_expected: expected,
    });
    const current = result.data?.current && parsePreferences(result.data.current);
    if (result.error || typeof result.data?.saved !== "boolean" || !current) return unavailable();
    if (!result.data.saved)
      return accountJson({ error: "Preferences changed on another device.", current }, 409);
    return accountJson(current);
  } catch {
    return unavailable();
  }
}
