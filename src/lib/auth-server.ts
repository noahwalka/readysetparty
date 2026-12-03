import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { accountFromChecks, type Account } from "./auth-policy";

const authCookie = "rsp-auth";
export const recoveryCookie = "rsp-recovery";

function trustedUrl(raw?: string) {
  if (!raw) return null;
  try {
    const url = new URL(raw);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    return !url.username &&
      !url.password &&
      (url.protocol === "https:" || (local && url.protocol === "http:"))
      ? url
      : null;
  } catch {
    return null;
  }
}

export function authConfig() {
  const supabase = trustedUrl(
    process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL,
  );
  const site = trustedUrl(process.env.SITE_URL);
  const key =
    process.env.SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!site || !supabase || !key) return null;
  if (!key.startsWith("sb_publishable_")) {
    try {
      if (key.split(".").length !== 3) return null;
      const claims = JSON.parse(
        Buffer.from(key.split(".")[1], "base64url").toString("utf8"),
      );
      if (claims.role !== "anon") return null;
    } catch {
      return null;
    }
  }
  return {
    url: supabase.origin,
    origin: site.origin,
    key,
    google: process.env.SUPABASE_GOOGLE_ENABLED === "true",
    secure: site.protocol === "https:",
  };
}

export async function authClient() {
  const config = authConfig();
  if (!config) return null;
  const jar = await cookies();
  return createServerClient(config.url, config.key, {
    auth: { experimental: { appendPkceFlowIdToRedirects: true } },
    cookieOptions: {
      name: authCookie,
      httpOnly: true,
      sameSite: "lax",
      secure: config.secure,
      path: "/",
    },
    cookies: {
      encode: "tokens-only",
      getAll: () => jar.getAll(),
      setAll(values) {
        for (const { name, value, options } of values)
          jar.set(name, value, {
            ...options,
            httpOnly: true,
            secure: config.secure,
          });
      },
    },
    global: {
      fetch: (url, init) => fetch(url, { ...init, cache: "no-store" }),
    },
  });
}

export type AccountClient = NonNullable<Awaited<ReturnType<typeof authClient>>>;

export async function readAccount(
  client: AccountClient,
): Promise<Account | null> {
  const {
    data: { user },
    error,
  } = await client.auth.getUser();
  if (error && error.name !== "AuthSessionMissingError" && error.status !== 401 && error.status !== 403) {
    throw error;
  }
  if (error || !user) return null;
  // Supabase Auth verifies the user and the RPC checks the live session and its owner.
  const state = await client.rpc("party_account_state");
  if (state.error) throw state.error;
  return accountFromChecks(user, state.data);
}

export async function getAccount(): Promise<Account | null> {
  const client = await authClient();
  return client ? await readAccount(client) : null;
}

export async function clearAccountCookies() {
  const jar = await cookies();
  for (const { name } of jar.getAll()) {
    if (
      name === authCookie ||
      name.startsWith(authCookie + ".") ||
      name.startsWith(authCookie + "-") ||
      name === recoveryCookie
    )
      jar.delete(name);
  }
}
