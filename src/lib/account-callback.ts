import "server-only";
import { cookies } from "next/headers";
import { authConfig, recoveryCookie } from "./auth-server";
import { authRedirect } from "./account-http";
import { safeReturn } from "./auth-policy";

export function returnGame(path: string) {
  return /^\/games\/([a-z0-9-]+)\?intent=after-dark$/.exec(safeReturn(path))?.[1];
}

export function expiredLink(returnTo = "/account") {
  const game = returnGame(returnTo);
  return authRedirect(
    "/sign-in?notice=link-expired" + (game ? "&game=" + game : ""),
  );
}

export async function stageRecovery(
  type: "otp" | "pkce",
  token: string,
  returnTo: string,
  flowId?: string | null,
) {
  const config = authConfig();
  if (!config || !/^[A-Za-z0-9._~-]{6,256}$/.test(token))
    return expiredLink(returnTo);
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
  const game = returnGame(returnTo);
  return authRedirect(game ? "/account/reset?game=" + game : "/account/reset");
}
