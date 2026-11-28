import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

test("the account migration enforces grants, session binding, verified adult confirmation, isolation and deletion", async () => {
  // Real PostgreSQL runs this migration in memory. These minimal fixtures supply the
  // managed GoTrue tables and gateway role/claim functions present on Supabase.
  const db = new PGlite();
  const user1 = "0ab00001-0000-4000-8000-000000000001";
  const user2 = "0ab00002-0000-4000-8000-000000000002";
  const session1 = "0ab00003-0000-4000-8000-000000000003";
  const session2 = "0ab00004-0000-4000-8000-000000000004";
  try {
    await db.exec(`
      create role anon; create role authenticated;
      create schema auth;
      create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz,deleted_at timestamptz,banned_until timestamptz);
      create table auth.sessions(id uuid primary key,user_id uuid references auth.users(id) on delete cascade,not_after timestamptz);
      create function auth.jwt() returns jsonb language sql stable as $$select current_setting('request.jwt.claims', true)::jsonb$$;
      create function auth.uid() returns uuid language sql stable as $$select (auth.jwt()->>'sub')::uuid$$;
    `);
    await db.exec(
      await readFile(
        new URL(
          "../supabase/migrations/202611280001_party_accounts.sql",
          import.meta.url,
        ),
        "utf8",
      ),
    );
    await db.query(
      "insert into auth.users (id,email) values ($1,'host@example.test'),($2,'guest@example.test')",
      [user1, user2],
    );
    await db.query(
      "insert into auth.sessions values ($1,$2,null),($3,$4,null)",
      [session1, user1, session2, user2],
    );
    async function actAs(user: string, session: string) {
      await db.exec("reset role; set role authenticated;");
      await db.query("select set_config('request.jwt.claims',$1,false)", [
        JSON.stringify({ sub: user, session_id: session }),
      ]);
    }
    async function rpc(name: string) {
      return (
        await db.query<{
          result: { id: string; verified: boolean; adult: boolean } | null;
        }>(`select public.${name}() as result`)
      ).rows[0].result;
    }
    await db.exec("set role anon");
    await assert.rejects(
      () => db.query("select public.party_account_state()"),
      /permission denied/i,
    );
    await actAs(user1, session1);
    await assert.rejects(
      () => db.query("select * from party_private.profiles"),
      /permission denied/i,
    );
    assert.equal((await rpc("party_account_state"))?.verified, false);
    await assert.rejects(() => rpc("party_confirm_adult"), /verified/i);
    await db.exec("reset role");
    await db.query(
      "update auth.users set email_confirmed_at=now() where id=$1",
      [user1],
    );
    await actAs(user1, session1);
    assert.equal((await rpc("party_account_state"))?.adult, false);
    await rpc("party_confirm_adult");
    assert.equal((await rpc("party_account_state"))?.adult, true);
    await db.query(
      "select public.party_save_preferences(array['charades'], 6, 'PG-13')",
    );
    assert.deepEqual(await rpc("party_preferences"), {
      favorites: ["charades"],
      players: 6,
      rating: "PG-13",
    });
    await assert.rejects(
      () =>
        db.query("select public.party_save_preferences('{}'::text[],2,'R')"),
      /Invalid/i,
    );
    await actAs(user2, session2);
    assert.deepEqual(await rpc("party_preferences"), {
      favorites: [],
      players: 0,
      rating: "G",
    });
    await actAs(user2, session1);
    assert.equal(await rpc("party_account_state"), null);
    await assert.rejects(() => rpc("party_delete_account"));
    await actAs(user1, session1);
    await rpc("party_revoke_session");
    assert.equal(await rpc("party_account_state"), null);
    await assert.rejects(() =>
      db.query("select public.party_save_preferences('{}'::text[],8,'PG')"),
    );
    await actAs(user2, session2);
    await rpc("party_delete_account");
    assert.equal(await rpc("party_account_state"), null);
    await db.exec("reset role");
    assert.deepEqual((await db.query("select id from auth.users")).rows, [
      { id: user1 },
    ]);
    assert.deepEqual(
      (await db.query("select user_id from party_private.profiles")).rows,
      [{ user_id: user1 }],
    );
  } finally {
    await db.close();
  }
});
