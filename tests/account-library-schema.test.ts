import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import type { SavedLibrary } from "../src/lib/play-history";

const firstOwner = "0ab00001-0000-4000-8000-000000000001";
const secondOwner = "0ab00002-0000-4000-8000-000000000002";
const firstSession = "0ab00003-0000-4000-8000-000000000003";
const secondSession = "0ab00004-0000-4000-8000-000000000004";
const mergeId = "0ab00005-0000-4000-8000-000000000005";
const invalidMergeId = "0ab00006-0000-4000-8000-000000000006";

const migrations = [
  "202611280001_party_accounts.sql",
  "202611280002_preferences_cas.sql",
  "202612030001_game_library.sql",
];

const day = (value: number) => `2026-01-${String(value).padStart(2, "0")}T18:00:00.000Z`;
const play = (slug: string, value: number) => ({ slug, lastPlayedAt: day(value) });

test("the database enforces game library ownership and merges retries safely", async (t) => {
  const db = new PGlite();
  t.after(() => db.close());

  // PostgreSQL executes the production migrations. The fixture supplies only
  // the gateway roles, validated JWT claims and the GoTrue account/session tables.
  await db.exec(`
    create role anon;
    create role authenticated;
    create schema auth;
    create table auth.users (
      id uuid primary key,
      email text,
      email_confirmed_at timestamptz,
      deleted_at timestamptz,
      banned_until timestamptz
    );
    create table auth.sessions (
      id uuid primary key,
      user_id uuid references auth.users(id) on delete cascade,
      not_after timestamptz
    );
    create function auth.jwt() returns jsonb language sql stable
    as $$select current_setting('request.jwt.claims', true)::jsonb$$;
    create function auth.uid() returns uuid language sql stable
    as $$select (auth.jwt()->>'sub')::uuid$$;
  `);
  for (const file of migrations) {
    const url = new URL(`../supabase/migrations/${file}`, import.meta.url);
    await db.exec(await readFile(url, "utf8"));
  }
  await db.query(
    `insert into auth.users (id, email, email_confirmed_at)
     values ($1, 'first@example.test', now()), ($2, 'second@example.test', now())`,
    [firstOwner, secondOwner],
  );
  await db.query(
    "insert into auth.sessions values ($1, $2, null), ($3, $4, null)",
    [firstSession, firstOwner, secondSession, secondOwner],
  );

  async function useSession(owner: string, session: string) {
    await db.exec("reset role; set role authenticated");
    await db.query("select set_config('request.jwt.claims', $1, false)", [
      JSON.stringify({ sub: owner, session_id: session }),
    ]);
  }

  async function read() {
    const result = await db.query<{ library: SavedLibrary }>(
      "select public.party_game_library() as library",
    );
    return result.rows[0].library;
  }

  async function write(
    owner: string,
    action: string,
    values: Partial<SavedLibrary & {
      slug: string;
      saved: boolean;
      lastPlayedAt: string;
      mergeId: string;
    }> = {},
  ) {
    const result = await db.query<{ library: SavedLibrary }>(
      "select public.party_write_game_library($1, $2, $3, $4, $5, $6, $7, $8) as library",
      [
        owner,
        action,
        values.slug ?? null,
        values.saved ?? null,
        values.lastPlayedAt ?? null,
        values.favorites ?? [],
        JSON.stringify(values.history ?? []),
        values.mergeId ?? null,
      ],
    );
    return result.rows[0].library;
  }

  await db.exec("set role anon");
  await assert.rejects(read, { code: "42501" });
  await assert.rejects(
    () => write(firstOwner, "favorite", { slug: "charades", saved: true }),
    { code: "42501" },
  );

  await useSession(firstOwner, firstSession);
  await assert.rejects(
    () => db.query("select * from party_private.game_history"),
    { code: "42501" },
  );
  await assert.rejects(
    () => db.query("select * from party_private.profiles"),
    { code: "42501" },
  );
  await assert.rejects(
    () => db.query("select * from party_private.game_library_imports"),
    { code: "42501" },
  );
  await assert.rejects(
    () => db.query("select party_private.game_library_for($1)", [secondOwner]),
    { code: "42501" },
  );

  // The favorite saved by the previous implementation survives. It does not
  // create a play time, and the new writer leaves former preferences intact.
  await db.query("select public.party_save_preferences(array['charades'], 6, 'PG-13')");
  assert.deepEqual(await read(), { favorites: ["charades"], history: [] });
  await write(firstOwner, "play", play("charades", 5));

  const guestLibrary = {
    mergeId,
    favorites: ["charades", "name-five", "charades"],
    history: [play("charades", 1), play("name-five", 6), play("name-five", 7)],
  };
  const imported = {
    favorites: ["charades", "name-five"],
    history: [play("name-five", 7), play("charades", 5)],
  };
  assert.deepEqual(await write(firstOwner, "merge", guestLibrary), imported);
  assert.deepEqual(await write(firstOwner, "merge", guestLibrary), imported);
  await assert.rejects(
    () => write(firstOwner, "merge", {
      mergeId: invalidMergeId,
      favorites: ["must-not-be-saved"],
      history: [{ slug: "word-bomb", lastPlayedAt: "yesterday" }],
    }),
    { code: "22023" },
  );
  assert.deepEqual(await read(), imported);

  // PGlite queues statements on one connection. Check the per-owner lock in
  // the installed function for independent connections to the hosted database.
  const definition = await db.query<{ definition: string }>(`
    select pg_get_functiondef(
      'public.party_write_game_library(uuid,text,text,boolean,timestamptz,text[],jsonb,uuid)'::regprocedure
    ) as definition
  `);
  assert.match(definition.rows[0].definition, /from party_private\.profiles where user_id = actor for update/i);
  await Promise.all([
    write(firstOwner, "favorite", { slug: "think-alike", saved: true }),
    write(firstOwner, "play", play("charades", 9)),
    write(firstOwner, "play", play("charades", 2)),
    write(firstOwner, "favorite", { slug: "name-five", saved: false }),
  ]);
  assert.deepEqual(await read(), {
    favorites: ["charades", "think-alike"],
    history: [play("charades", 9), play("name-five", 7)],
  });
  assert.deepEqual(
    (await db.query<{ preferences: object }>("select public.party_preferences() as preferences"))
      .rows[0].preferences,
    {
      favorites: ["charades", "think-alike"],
      players: 6,
      rating: "PG-13",
    },
  );

  await useSession(secondOwner, firstSession);
  await assert.rejects(read, { code: "42501" });
  await assert.rejects(() => write(secondOwner, "clear-history"), { code: "42501" });

  await useSession(secondOwner, secondSession);
  assert.deepEqual(await read(), { favorites: [], history: [] });
  await assert.rejects(() => write(firstOwner, "clear-history"), { code: "42501" });
  await write(secondOwner, "favorite", { slug: "word-bomb", saved: true });
  const secondLibrary = { favorites: ["word-bomb"], history: [play("word-bomb", 6)] };
  assert.deepEqual(await write(secondOwner, "play", play("word-bomb", 6)), secondLibrary);

  await useSession(firstOwner, firstSession);
  const cleared = {
    favorites: ["charades", "think-alike"],
    history: [],
  };
  assert.deepEqual(await write(firstOwner, "clear-history"), cleared);
  // A confirmed import may be retried after a lost response and a later clear.
  // The same receipt must preserve the user's changes since the first import.
  assert.deepEqual(await write(firstOwner, "merge", guestLibrary), cleared);
  await db.query("select public.party_revoke_session()");
  await assert.rejects(read, { code: "42501" });
  await assert.rejects(
    () => write(firstOwner, "favorite", { slug: "think-alike", saved: false }),
    { code: "42501" },
  );

  await useSession(secondOwner, secondSession);
  assert.deepEqual(await read(), secondLibrary);
});
