import { createClient } from "@supabase/supabase-js";
import { authConfig } from "@/lib/auth-server";
import { authRedirect } from "@/lib/account-http";
import { safeReturn } from "@/lib/auth-policy";
import { expiredLink, returnGame, stageRecovery } from "@/lib/account-callback";

export const dynamic = "force-dynamic";

// Optional token-hash email templates work when the email opens in another browser.
export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const config = authConfig();
  const token = query.get("token_hash");

  let returnTo = safeReturn(query.get("returnTo"));
  try {
    const redirect = new URL(query.get("redirect_to") ?? "");
    if (
      config &&
      redirect.origin === config.origin &&
      redirect.pathname === "/auth/callback"
    )
      returnTo = safeReturn(redirect.searchParams.get("returnTo"));
  } catch {
    /* A return destination is optional. */
  }
  if (!config || !token || !/^[A-Za-z0-9._~-]{6,256}$/.test(token))
    return expiredLink(returnTo);
  const type = query.get("type");
  if (type === "recovery") return stageRecovery("otp", token, returnTo);
  if (type !== "signup" && type !== "email") return expiredLink(returnTo);
  try {
    // Verify the email; an unsolicited cross-device link cannot switch the viewer's account.
    const client = createClient(config.url, config.key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
      global: {
        fetch: (url, init) => fetch(url, { ...init, cache: "no-store" }),
      },
    });
    const { error } = await client.auth.verifyOtp({ type, token_hash: token });
    if (error) return expiredLink(returnTo);
    await client.auth.signOut({ scope: "local" });
    const game = returnGame(returnTo);
    return authRedirect(
      "/sign-in?notice=verified" + (game ? "&game=" + game : ""),
    );
  } catch {
    return expiredLink(returnTo);
  }
}
