import { authClient, readAccount } from "@/lib/auth-server";
import { accountJson, requestBody, signedOut, unavailable } from "@/lib/account-http";
import { isGameSlug } from "@/lib/auth-policy";
import { isPlayTime, parseGameLibrary } from "@/lib/library-policy";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const client = await authClient();
    if (!client) return unavailable();
    const account = await readAccount(client);
    if (!account) return signedOut();
    const { data, error } = await client.rpc("party_game_library");
    if (error?.code === "42501") return signedOut();
    const library = error ? null : parseGameLibrary(data, true);
    return library ? accountJson({ owner: account.id, library }) : unavailable();
  } catch {
    return unavailable();
  }
}

function mutation(body: Record<string, unknown>) {
  switch (body.action) {
    case "favorite":
      return isGameSlug(body.slug) && typeof body.saved === "boolean"
        ? { p_action: body.action, p_slug: body.slug, p_saved: body.saved }
        : null;
    case "play":
      return isGameSlug(body.slug) && isPlayTime(body.lastPlayedAt)
        ? { p_action: body.action, p_slug: body.slug, p_last_played_at: body.lastPlayedAt }
        : null;
    case "clear-history":
      return { p_action: body.action };
    case "merge": {
      const { mergeId } = body;
      if (typeof mergeId !== "string" || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(mergeId))
        return null;
      const library = parseGameLibrary(body.library, true);
      return library
        ? {
            p_action: body.action,
            p_merge_id: mergeId,
            p_favorites: library.favorites,
            p_history: library.history,
          }
        : null;
    }
    default:
      return null;
  }
}

export async function POST(request: Request) {
  const body = await requestBody(request);
  if (body instanceof Response) return body;
  const change = mutation(body);
  if (!change) return accountJson({ error: "Couldn’t accept that game save request." }, 400);
  try {
    const client = await authClient();
    if (!client) return unavailable();
    const account = await readAccount(client);
    if (!account) return signedOut();
    if (body.owner !== account.id)
      return accountJson({ error: "The signed-in account changed." }, 409);

    const { data, error } = await client.rpc("party_write_game_library", {
      p_owner: account.id,
      ...change,
    });
    if (error?.code === "42501") return signedOut();
    if (error?.code === "22023")
      return accountJson({ error: "Couldn’t save these games. Check the game and play time." }, 400);
    const library = error ? null : parseGameLibrary(data, true);
    return library ? accountJson({ owner: account.id, library }) : unavailable();
  } catch {
    return unavailable();
  }
}
