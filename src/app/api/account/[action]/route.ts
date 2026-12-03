import { cookies } from "next/headers";
import {
  authClient,
  authConfig,
  clearAccountCookies,
  readAccount,
  recoveryCookie,
} from "@/lib/auth-server";
import {
  accountJson,
  callbackUrl,
  requestBody,
  unavailable,
} from "@/lib/account-http";
import { profileName, safeReturn, validEmail } from "@/lib/auth-policy";

const emailActions = new Set(["signup", "login", "forgot", "resend"]);
const passwordActions = new Set(["signup", "login", "reset"]);
const actions = new Set([
  ...emailActions,
  ...passwordActions,
  "google",
  "logout",
]);

export async function POST(
  request: Request,
  { params }: { params: Promise<{ action: string }> },
) {
  const { action } = await params;
  if (!actions.has(action))
    return accountJson({ error: "Unknown account action." }, 404);
  const body = await requestBody(request);
  if (body instanceof Response) return body;
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const returnTo = safeReturn(body.returnTo);
  const displayName = profileName(body.displayName);

  if (emailActions.has(action) && !validEmail(email))
    return accountJson({ error: "Enter a valid email address." }, 400);
  if (passwordActions.has(action) && (!password || password.length > 256))
    return accountJson({ error: "Enter a valid password." }, 400);
  if (action === "signup" && body.displayName && !displayName)
    return accountJson({ error: "Use a display name of up to 80 characters." }, 400);
  if (
    (action === "signup" || action === "reset") &&
    (password.length < 8 || Buffer.byteLength(password, "utf8") > 72)
  )
    return accountJson(
      {
        error:
          "Use at least 8 characters and at most 72 bytes for your password.",
      },
      400,
    );
  try {
    const config = authConfig();
    const client = await authClient();
    if (!client || !config) return unavailable();
    const callback = callbackUrl(config.origin, returnTo);
    switch (action) {
      case "signup": {
        const { error, data } = await client.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: callback,
            ...(displayName ? { data: { display_name: displayName } } : {}),
          },
        });
        if (error)
          return accountJson(
            {
              error:
                "Could not create the account. Check your password requirements or try again later.",
            },
            error.status === 429 ? 429 : 400,
          );
        const account = data.session ? await readAccount(client) : null;
        return accountJson({
          account,
          message: account
            ? "Account created."
            : "Check your inbox for a confirmation link. If you already have an account, sign in.",
          ...(account ? { redirectTo: returnTo } : {}),
        });
      }
      case "login": {
        const { error } = await client.auth.signInWithPassword({
          email,
          password,
        });
        if (error)
          return accountJson(
            {
              error:
                error.code === "email_not_confirmed"
                  ? "Confirm your email before signing in."
                  : "Could not sign in. Check your email and password.",
            },
            error.status === 429 ? 429 : 401,
          );
        const account = await readAccount(client);
        return account
          ? accountJson({ account, redirectTo: returnTo })
          : unavailable();
      }
      case "forgot":
      case "resend": {
        const result =
          action === "forgot"
            ? await client.auth.resetPasswordForEmail(email, {
                redirectTo: callbackUrl(config.origin, returnTo, "recovery"),
              })
            : await client.auth.resend({
                type: "signup",
                email,
                options: { emailRedirectTo: callback },
              });
        if (result.error?.status === 429)
          return accountJson(
            { error: "Please wait before requesting another email." },
            429,
          );
        if (
          result.error &&
          (!result.error.status || result.error.status >= 500)
        )
          return unavailable();
        return accountJson({
          message:
            action === "forgot"
              ? "If an account can receive a reset link, check your inbox."
              : "Check your inbox for a new confirmation link if one is needed.",
        });
      }
      case "google": {
        if (!config.google)
          return accountJson({ error: "Google sign-in is unavailable." }, 503);
        const { data, error } = await client.auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo: callback,
            skipBrowserRedirect: true,
            queryParams: { prompt: "select_account" },
          },
        });
        return !error && data.url
          ? accountJson({ redirectTo: data.url })
          : unavailable();
      }
      case "reset": {
        const jar = await cookies();
        const stored = jar.get(recoveryCookie)?.value;
        if (!stored)
          return accountJson(
            { error: "Open the password reset link from your email first." },
            400,
          );
        const [type, token, flowId] = stored.split(":");
        let valid = false;
        if (type === "otp" && token) {
          const result = await client.auth.verifyOtp({
            type: "recovery",
            token_hash: token,
          });
          valid = !result.error && !!result.data.session;
        } else if (type === "pkce" && token) {
          const result = await client.auth.exchangeCodeForSession(
            token,
            flowId ? { flowId } : undefined,
          );
          valid =
            !result.error &&
            "redirectType" in result.data &&
            result.data.redirectType === "recovery" &&
            !!result.data.session;
          if (!valid && result.data.session) {
            await client.auth.signOut({ scope: "local" });
            await clearAccountCookies();
          }
        }
        jar.delete(recoveryCookie);
        if (!valid)
          return accountJson(
            {
              error:
                "That reset link expired or has already been used. Request a new one.",
            },
            400,
          );
        const { error } = await client.auth.updateUser({ password });
        if (error)
          return accountJson(
            {
              error:
                "The password could not be changed. Request a new link and use a different password.",
            },
            400,
          );
        const account = await readAccount(client);
        return accountJson({
          account,
          message: "Password updated.",
          redirectTo: account ? returnTo : "/sign-in",
        });
      }
      case "logout": {
        if (body.ownerId !== undefined) {
          const account = await readAccount(client);
          if (account && body.ownerId !== account.id)
            return accountJson({ error: "The signed-in account changed." }, 409);
        }
        let revoked = false;
        try {
          const result = await client.rpc("party_revoke_session");
          const { error } = await client.auth.signOut({ scope: "local" });
          revoked = !result.error || !error || error.name === "AuthSessionMissingError";
        } finally {
          await clearAccountCookies();
        }
        if (!revoked)
          return accountJson(
            {
              error:
                "Signed out on this device. The service could not confirm remote session revocation.",
            },
            503,
          );
        return accountJson({ account: null, message: "Signed out." });
      }
      default:
        return accountJson({ error: "Unknown account action." }, 404);
    }
  } catch {
    return unavailable();
  }
}
