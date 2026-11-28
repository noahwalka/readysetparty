import "server-only";
import { authConfig } from "./auth-server";

export function accountJson(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      Vary: "Cookie",
      "X-Robots-Tag": "noindex",
      "Referrer-Policy": "no-referrer",
    },
  });
}

export const unavailable = () =>
  accountJson(
    {
      error:
        "Accounts are unavailable right now. You can still play without signing in.",
    },
    503,
  );
export const signedOut = () =>
  accountJson({ error: "Sign in again to continue." }, 401);

export async function requestBody(request: Request) {
  const config = authConfig();
  if (!config) return unavailable();
  if (request.headers.get("origin") !== config.origin)
    return accountJson(
      { error: "Use this site to make account changes." },
      403,
    );
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    return accountJson({ error: "Send a JSON account request." }, 415);
  if (Number(request.headers.get("content-length")) > 16000)
    return accountJson({ error: "That request is too large." }, 413);
  try {
    const reader = request.body?.getReader();
    if (!reader) throw new Error();
    const chunks: Uint8Array[] = [];
    let bytes = 0;
    for (;;) {
      const part = await reader.read();
      if (part.done) break;
      bytes += part.value.byteLength;
      if (bytes > 16000) {
        await reader.cancel();
        return accountJson({ error: "That request is too large." }, 413);
      }
      chunks.push(part.value);
    }
    const value: unknown = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!value || Array.isArray(value) || typeof value !== "object")
      throw new Error();
    return value as Record<string, unknown>;
  } catch {
    return accountJson({ error: "Invalid account request." }, 400);
  }
}

export function callbackUrl(origin: string, returnTo: string, flow?: string) {
  const url = new URL("/auth/callback", origin);
  url.searchParams.set("returnTo", returnTo);
  if (flow) url.searchParams.set("flow", flow);
  return url.toString();
}

export function authRedirect(destination: string) {
  return new Response(null, {
    status: 303,
    headers: {
      Location: destination,
      "Cache-Control": "private, no-store",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex",
    },
  });
}
