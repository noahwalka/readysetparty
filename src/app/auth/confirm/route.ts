import { createClient } from "@supabase/supabase-js";
import { authConfig } from "@/lib/auth-server";
import { authRedirect } from "@/lib/account-http";
import { expiredLink, stageRecovery } from "@/lib/account-callback";

export const dynamic = "force-dynamic";

// Optional token-hash email templates work when the email opens in another browser.
export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const config = authConfig();
  const token = query.get("token_hash");
  if (!config || !token || !/^[A-Za-z0-9._~-]{6,256}$/.test(token))
    return expiredLink();
  const type = query.get("type");
  if (type === "recovery") return stageRecovery("otp", token);
  if (type !== "signup" && type !== "email") return expiredLink();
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
    if (error) return expiredLink();
    await client.auth.signOut({ scope: "local" });
    return authRedirect("/sign-in?notice=verified");
  } catch {
    return expiredLink();
  }
}
