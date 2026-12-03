// This loopback test provider keeps only synthetic account data in memory.
// The app still exercises its real Supabase client, cookies and route handlers.
import { randomBytes, randomUUID } from "node:crypto";
import { createServer } from "node:http";

type Play = { slug: string; lastPlayedAt: string };
type Library = { favorites: string[]; history: Play[] };
type User = {
  id: string;
  email: string;
  name: string;
  library: Library;
};
type Session = { user: User; sid: string; revoked: boolean };

const password = "Fixture-only-passphrase!";
const people: ReadonlyArray<readonly [string, string, Library]> = [
  ["merge-owner", "Fixture Merge Owner", {
    favorites: ["charades", "name-five"],
    history: [
      { slug: "charades", lastPlayedAt: "2024-01-03T12:00:00.000Z" },
      { slug: "name-five", lastPlayedAt: "2024-01-02T12:00:00.000Z" },
    ],
  }],
  ["other-owner", "Fixture Other Owner", { favorites: [], history: [] }],
  ["failed-write", "Fixture Failed Write", { favorites: [], history: [] }],
];
const users = new Map<string, User>();
for (const [local, name, library] of people) {
  const email = `${local}@example.test`;
  users.set(email, { id: randomUUID(), email, name, library });
}

const sessions = new Map<string, Session>();
const refreshTokens = new Map<string, Session>();
const mergeReceipts = new Map<string, Set<string>>();
let failedFavoriteWrite = false;

function authUser(user: User) {
  const date = "2024-01-01T00:00:00.000Z";
  return {
    id: user.id,
    email: user.email,
    aud: "authenticated",
    role: "authenticated",
    created_at: date,
    updated_at: date,
    confirmed_at: date,
    email_confirmed_at: date,
    app_metadata: { provider: "email", providers: ["email"] },
    user_metadata: { display_name: user.name },
    identities: [],
  };
}

function issue(user: User) {
  const now = Math.floor(Date.now() / 1000);
  const session = { user, sid: randomUUID(), revoked: false };
  const encode = (value: unknown) =>
    Buffer.from(JSON.stringify(value)).toString("base64url");
  const accessToken = [
    encode({ alg: "HS256", typ: "JWT" }),
    encode({
      sub: user.id,
      role: "authenticated",
      aud: "authenticated",
      session_id: session.sid,
      exp: now + 3600,
      iat: now,
      email: user.email,
    }),
    randomBytes(32).toString("base64url"),
  ].join(".");
  const refreshToken = randomUUID();
  sessions.set(accessToken, session);
  refreshTokens.set(refreshToken, session);
  return {
    access_token: accessToken,
    token_type: "bearer",
    refresh_token: refreshToken,
    expires_in: 3600,
    expires_at: now + 3600,
    user: authUser(user),
  };
}

function recordPlays(user: User, entries: Play[]) {
  const bySlug = new Map(user.library.history.map((entry) => [entry.slug, entry]));
  for (const entry of entries) {
    const previous = bySlug.get(entry.slug);
    if (!previous || entry.lastPlayedAt > previous.lastPlayedAt) {
      bySlug.set(entry.slug, entry);
    }
  }
  user.library.history = [...bySlug.values()].sort((left, right) =>
    right.lastPlayedAt.localeCompare(left.lastPlayedAt),
  );
}

const server = createServer(async (request, response) => {
  const send = (status: number, body: unknown) => {
    response.writeHead(status, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    });
    response.end(JSON.stringify(body));
  };

  try {
    const url = new URL(request.url ?? "/", "http://127.0.0.1:3279");
    const path = url.pathname;
    if (path === "/ready") {
      send(200, { ready: true });
      return;
    }
    let raw = "";
    for await (const chunk of request) raw += chunk;
    const body = raw ? JSON.parse(raw) : {};
    if (path === "/auth/v1/token" && request.method === "POST") {
      const grant = url.searchParams.get("grant_type");
      if (grant === "password") {
        const user = users.get(body.email);
        if (user && body.password === password) {
          send(200, issue(user));
          return;
        }
      } else if (grant === "refresh_token") {
        const session = refreshTokens.get(body.refresh_token);
        if (session && !session.revoked) {
          send(200, issue(session.user));
          return;
        }
      }
      send(400, { code: "invalid_credentials", message: "Invalid fixture credentials" });
      return;
    }

    const access = request.headers.authorization?.replace(/^Bearer /i, "");
    const session = access && sessions.get(access);
    if (!session || session.revoked) {
      const logout = path === "/auth/v1/logout";
      send(logout ? 200 : 401, logout ? {} : { code: "bad_jwt", message: "Unauthorized" });
      return;
    }
    const { user } = session;
    switch (path) {
      case "/auth/v1/user":
        send(200, authUser(user));
        return;
      case "/auth/v1/logout":
      case "/rest/v1/rpc/party_revoke_session":
        session.revoked = true;
        send(200, null);
        return;
      case "/rest/v1/rpc/party_account_state":
        send(200, { id: user.id, email: user.email, verified: true });
        return;
      case "/rest/v1/rpc/party_game_library":
        send(200, user.library);
        return;
      case "/rest/v1/rpc/party_write_game_library":
        if (body.p_owner !== user.id) {
          send(403, { code: "42501", message: "Wrong fixture owner" });
          return;
        }
        break;
      default:
        send(404, { error: "Unknown fixture route" });
        return;
    }

    switch (body.p_action) {
      case "merge": {
        if (typeof body.p_merge_id !== "string" || !/^[\da-f-]{36}$/i.test(body.p_merge_id)) {
          send(400, { code: "22023", message: "Missing fixture merge ID" });
          return;
        }
        const receipts = mergeReceipts.get(user.id) ?? new Set<string>();
        if (!receipts.has(body.p_merge_id)) {
          user.library.favorites = [...new Set<string>([
            ...user.library.favorites,
            ...body.p_favorites,
          ])];
          recordPlays(user, body.p_history);
          receipts.add(body.p_merge_id);
          mergeReceipts.set(user.id, receipts);
        }
        break;
      }
      case "favorite":
        if (user.email === "failed-write@example.test" && !failedFavoriteWrite) {
          failedFavoriteWrite = true;
          send(503, { code: "XX000", message: "Fixture write is unavailable" });
          return;
        }
        if (body.p_saved) {
          user.library.favorites = [...new Set([...user.library.favorites, body.p_slug])];
        } else {
          user.library.favorites = user.library.favorites.filter((slug) => slug !== body.p_slug);
        }
        break;
      case "play":
        recordPlays(user, [{ slug: body.p_slug, lastPlayedAt: body.p_last_played_at }]);
        break;
      case "clear-history":
        user.library.history = [];
        break;
      default:
        send(400, { code: "22023", message: "Unknown fixture mutation" });
        return;
    }
    send(200, user.library);
  } catch {
    if (!response.headersSent) send(400, { error: "Malformed fixture request" });
  }
});

server.listen(3279, "127.0.0.1");
