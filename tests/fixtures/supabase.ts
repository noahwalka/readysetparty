// Loopback-only stand-in for GoTrue and the project's PostgREST RPCs. The real app
// still owns cookie transport, identity verification, authorization and R deck loading.
import { createServer } from "node:http";
import { createHash, randomUUID, randomBytes } from "node:crypto";
import { once } from "node:events";

const host = "127.0.0.1";
const port = 3279;
const password = "Fixture-only-passphrase!";
type Profile = {
  id: string;
  email: string;
  verified: boolean;
  adult: boolean;
  preferences: { favorites: string[]; players: number; rating: string };
};
const users = new Map<string, Profile>();
for (const [local, verified, adult] of [
  ["unverified", false, false],
  ["unverified-adult", false, true],
  ["adult", true, true],
  ["adult-return", true, true],
  ["adult-tabs", true, true],
  ["oauth", true, false],
  ["pkce-recovery", true, false],
  ["attest", true, false],
  ["preferences", true, false],
  ["simultaneous", true, false],
  ["fresh", true, false],
] as const) {
  const email = local + "@example.test";
  users.set(email, {
    email,
    id: randomUUID(),
    verified,
    adult,
    preferences: { favorites: [], players: 0, rating: "G" },
  });
}
const passwords = new Map([...users.keys()].map((email) => [email, password]));
// Test mailbox: no external addresses, messages or delivery service are used.
const mail = new Map<
  string,
  {
    email: string;
    type: "signup" | "recovery";
    token: string;
    redirect: string;
    challenge?: string;
  }
>();
const sendMail = (
  email: string,
  type: "signup" | "recovery",
  redirect: string,
  challenge?: string,
) => {
  mail.set(email, { email, type, token: randomUUID(), redirect, challenge });
};
const authCodes = new Map<string, { user: Profile; challenge: string }>();
function codeRedirect(user: Profile, challenge: string, redirect: string) {
  const target = new URL(redirect);
  if (
    target.origin !== "http://127.0.0.1:3278" ||
    target.pathname !== "/auth/callback"
  )
    throw new Error("Unknown callback");
  const code = randomUUID();
  authCodes.set(code, { user, challenge });
  target.searchParams.set("code", code);
  return target.toString();
}
const sessions = new Map<
  string,
  { user: Profile; sid: string; revoked: boolean }
>();
const deniedInDatabase = new Set<string>();
const refreshTokens = new Map<string, string>();
const json64 = (obj: unknown) =>
  Buffer.from(JSON.stringify(obj)).toString("base64url");
function authUser(user: Profile) {
  const timestamp = "2026-01-01T00:00:00.000Z";
  return {
    id: user.id,
    aud: "authenticated",
    role: "authenticated",
    email: user.email,
    created_at: timestamp,
    updated_at: timestamp,
    ...(user.verified
      ? { confirmed_at: timestamp, email_confirmed_at: timestamp }
      : {}),
    // Untrusted user metadata is deliberately more permissive than the actual account.
    app_metadata: { provider: "email", providers: ["email"] },
    user_metadata: { adult: true, verified: true },
    identities: [],
  };
}
function issue(user: Profile) {
  const now = Math.floor(Date.now() / 1000);
  const sid = randomUUID();
  const access = [
    json64({ alg: "HS256", typ: "JWT" }),
    json64({
      sub: user.id,
      role: "authenticated",
      aud: "authenticated",
      session_id: sid,
      exp: now + 3600,
      iat: now,
      email: user.email,
    }),
    randomBytes(32).toString("base64url"),
  ].join(".");
  const refresh = randomUUID();
  refreshTokens.set(refresh, access);
  sessions.set(access, { user, sid, revoked: false });
  return {
    access_token: access,
    token_type: "bearer",
    refresh_token: refresh,
    expires_in: 3600,
    expires_at: now + 3600,
    user: authUser(user),
  };
}

const server = createServer(async (req, res) => {
  const send = (code: number, value: unknown) => {
    res.writeHead(code, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    });
    res.end(JSON.stringify(value));
  };
  try {
    const path = new URL(req.url || "/", "http://" + host);
    if (path.pathname === "/ready") {
      send(200, { ready: true });
      return;
    }
    let data = "";
    for await (const chunk of req) data += chunk;
    const body = data ? JSON.parse(data) : {};
    const token = req.headers.authorization?.replace(/^Bearer /i, "") ?? "";
    const session = sessions.get(token);
    if (path.pathname === "/mailbox" && req.method === "GET") {
      const m = mail.get(path.searchParams.get("email") ?? "");
      if (!m) {
        send(404, {});
        return;
      }
      if (path.searchParams.get("template") === "default") {
        const user = users.get(m.email);
        if (!user || !m.challenge) {
          send(400, { error: "No mail challenge" });
          return;
        }
        if (m.type === "signup") user.verified = true;
        mail.delete(m.email);
        send(200, { link: codeRedirect(user, m.challenge, m.redirect) });
        return;
      }
      const link = new URL("/auth/confirm", "http://127.0.0.1:3278");
      link.searchParams.set("type", m.type);
      link.searchParams.set("token_hash", m.token);
      link.searchParams.set("redirect_to", m.redirect);
      send(200, { link: link.toString() });
      return;
    }
    if (path.pathname === "/auth/v1/signup" && req.method === "POST") {
      if (
        typeof body.email !== "string" ||
        !body.email.endsWith("@example.test") ||
        users.has(body.email)
      ) {
        send(400, { message: "Invalid fixture signup" });
        return;
      }
      const u: Profile = {
        email: body.email,
        id: randomUUID(),
        verified: false,
        adult: false,
        preferences: { rating: "G", players: 0, favorites: [] },
      };
      users.set(u.email, u);
      passwords.set(u.email, body.password);
      sendMail(
        u.email,
        "signup",
        path.searchParams.get("redirect_to") || "",
        body.code_challenge,
      );
      send(200, authUser(u));
      return;
    }
    if (
      ["/auth/v1/recover", "/auth/v1/resend"].includes(path.pathname) &&
      req.method === "POST"
    ) {
      if (users.has(body.email))
        sendMail(
          body.email,
          path.pathname.endsWith("recover") ? "recovery" : "signup",
          path.searchParams.get("redirect_to") || "",
          body.code_challenge,
        );
      send(200, {});
      return;
    }
    if (path.pathname === "/auth/v1/verify" && req.method === "POST") {
      const record = [...mail.values()].find(
        (m) =>
          m.token === body.token_hash &&
          (body.type === m.type ||
            (m.type === "signup" && body.type === "email")),
      );
      if (!record) {
        send(403, { message: "Expired test link" });
        return;
      }
      const u = users.get(record.email);
      if (!u) {
        send(403, {});
        return;
      }
      mail.delete(record.email);
      u.verified = true;
      send(200, issue(u));
      return;
    }
    // Simulate the authorization provider only after the application has generated
    // a real PKCE challenge. No Google infrastructure or credentials are used.
    if (path.pathname === "/auth/v1/authorize" && req.method === "GET") {
      const query = path.searchParams;
      const user = users.get("oauth@example.test");
      if (
        !user ||
        query.get("provider") !== "google" ||
        query.get("code_challenge_method")?.toLowerCase() !== "s256" ||
        !query.get("code_challenge")
      ) {
        send(400, { error: "Invalid initiation" });
        return;
      }
      const location = codeRedirect(
        user,
        query.get("code_challenge")!,
        query.get("redirect_to") ?? "",
      );
      res.writeHead(303, { Location: location, "Cache-Control": "no-store" });
      res.end();
      return;
    }
    if (path.pathname === "/auth/v1/token" && req.method === "POST") {
      if (path.searchParams.get("grant_type") === "pkce") {
        const grant = authCodes.get(body.auth_code);
        if (
          !grant ||
          typeof body.code_verifier !== "string" ||
          createHash("sha256")
            .update(body.code_verifier)
            .digest("base64url") !== grant.challenge
        ) {
          send(403, {
            code: "bad_code_verifier",
            message: "Invalid test code",
          });
          return;
        }
        authCodes.delete(body.auth_code);
        send(200, issue(grant.user));
        return;
      }
      if (path.searchParams.get("grant_type") === "password") {
        const user = users.get(body.email?.toLowerCase());
        if (!user || body.password !== passwords.get(user.email)) {
          send(400, {
            code: "invalid_credentials",
            message: "Invalid login credentials",
          });
          return;
        }
        send(200, issue(user));
        return;
      }
      const previous = sessions.get(
        refreshTokens.get(body.refresh_token) || "",
      );
      if (previous && !previous.revoked) {
        send(200, issue(previous.user));
        return;
      }
    }
    if (!session || session.revoked) {
      send(401, { code: "bad_jwt", message: "Unauthorized" });
      return;
    }
    const { user } = session;
    if (path.pathname === "/auth/v1/user" && req.method === "GET") {
      send(200, authUser(user));
      return;
    }
    if (path.pathname === "/auth/v1/user" && req.method === "PUT") {
      if (typeof body.password !== "string") {
        send(400, { message: "Invalid test password" });
        return;
      }
      passwords.set(user.email, body.password);
      send(200, authUser(user));
      return;
    }
    if (path.pathname === "/auth/v1/logout") {
      session.revoked = true;
      send(200, {});
      return;
    }
    const action = path.pathname.slice("/rest/v1/rpc/".length);
    if (!path.pathname.startsWith("/rest/v1/rpc/")) {
      send(404, { error: "Unknown fixture route" });
      return;
    }
    const state = () => ({
      id: user.id,
      email: user.email,
      verified: user.verified,
      adult: user.adult,
    });
    switch (action) {
      case "party_account_state":
        send(200, deniedInDatabase.has(session.sid) ? null : state());
        break;
      case "party_confirm_adult":
        if (!user.verified) {
          send(403, { error: "Verify email first" });
          return;
        }
        user.adult = true;
        send(200, state());
        break;
      case "party_preferences":
        send(200, user.preferences);
        break;
      case "party_save_preferences": {
        const requested = {
          favorites: body.p_favorites,
          players: body.p_players,
          rating: body.p_rating,
        };
        const same = (p: Profile["preferences"]) =>
          p &&
          p.players === user.preferences.players &&
          p.rating === user.preferences.rating &&
          JSON.stringify(p.favorites) ===
            JSON.stringify(user.preferences.favorites);
        const saved = Boolean(same(requested) || same(body.p_expected));
        if (saved) user.preferences = requested;
        send(200, { saved, current: user.preferences });
        break;
      }
      case "party_delete_account":
        users.delete(user.email);
        for (const s of sessions.values())
          if (s.user.id === user.id) s.revoked = true;
        send(200, null);
        break;
      case "party_revoke_session":
        deniedInDatabase.add(session.sid);
        send(200, null);
        break;
      default:
        send(404, { error: "Unknown fixture RPC" });
    }
  } catch {
    if (!res.headersSent) send(400, { error: "Malformed fixture request" });
  }
});
server.listen(port, host);
once(server, "listening").then(() =>
  console.log("Loopback test identity provider ready."),
);
