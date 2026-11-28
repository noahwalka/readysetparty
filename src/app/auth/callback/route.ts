import { authClient, authConfig } from "@/lib/auth-server";
import { authRedirect } from "@/lib/account-http";
import { safeReturn } from "@/lib/auth-policy";
import { expiredLink, stageRecovery } from "@/lib/account-callback";

export const dynamic = "force-dynamic";

// Supabase verifies the provider callback and returns a one-time PKCE code here.
export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const returnTo = safeReturn(query.get("returnTo"));
  const code = query.get("code");
  if (!authConfig() || !code || !/^[A-Za-z0-9._~-]{6,256}$/.test(code))
    return expiredLink(returnTo);
  if (query.get("flow") === "recovery")
    return stageRecovery("pkce", code, returnTo, query.get("sb_flow_id"));
  try {
    const client = await authClient();
    if (!client) return expiredLink(returnTo);
    const { data, error } = await client.auth.exchangeCodeForSession(
      code,
      query.get("sb_flow_id")
        ? { flowId: query.get("sb_flow_id")! }
        : undefined,
    );
    if (error || !data.session) return expiredLink(returnTo);
    return authRedirect(returnTo);
  } catch {
    return expiredLink(returnTo);
  }
}
