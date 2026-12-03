import "server-only";
import { cookies } from "next/headers";
import { authConfig, recoveryCookie } from "./auth-server";
import { authRedirect } from "./account-http";

export function expiredLink() {
  return authRedirect("/sign-in?notice=link-expired");
}

export async function stageRecovery(
  type: "otp" | "pkce",
  token: string,
  flowId?: string | null,
) {
  const config = authConfig();
  if (!config || !/^[A-Za-z0-9._~-]{6,256}$/.test(token))
    return expiredLink();
  const jar = await cookies();
  jar.set(
    recoveryCookie,
    [
      type,
      token,
      flowId && /^[a-f0-9]{16,64}$/i.test(flowId) ? flowId : "",
    ].join(":"),
    {
      httpOnly: true,
      secure: config.secure,
      sameSite: "lax",
      path: "/",
      maxAge: 600,
    },
  );
  return authRedirect("/account/reset");
}
