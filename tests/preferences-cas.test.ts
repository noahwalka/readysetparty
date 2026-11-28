import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";

test("Postgres rejects a stale preference baseline and preserves independent device edits after rebase", async () => {
  const db = new PGlite();
  const owner = "0ab00001-0000-4000-8000-000000000001";
  const sid = "0ab00001-0000-4000-8000-000000000002";
  try {
    await db.exec(`
      create role anon; create role authenticated; create schema auth;
      create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz,deleted_at timestamptz,banned_until timestamptz);
      create table auth.sessions(id uuid primary key,user_id uuid references auth.users(id),not_after timestamptz);
      create function auth.uid() returns uuid language sql stable as $$select '${owner}'::uuid$$;
      create function auth.jwt() returns jsonb language sql stable as $$select jsonb_build_object('session_id','${sid}')$$;
    `);
    for (const file of ["202611280001_party_accounts.sql","202611280002_preferences_cas.sql"]) {
      await db.exec(await readFile(new URL("../supabase/migrations/"+file,import.meta.url),"utf8"));
    }
    await db.query("insert into auth.users(id) values ($1)",[owner]);
    await db.query("insert into auth.sessions(id,user_id) values ($1,$2)",[sid,owner]);
    await db.exec("set role anon");
    await assert.rejects(db.query("select public.party_save_preferences('{}'::text[],2,'G')"), /permission denied/);
    await db.exec("reset role; set role authenticated");
    type Prefs = {favorites:string[]; rating:string; players:number};
    const save=async (next:Prefs, baseline:Prefs) => {
      const result = await db.query<{result:{saved:boolean;current:Prefs}}>(
        "select public.party_save_preferences($1::text[],$2,$3,$4::jsonb) as result",
        [next.favorites,next.players,next.rating,JSON.stringify(baseline)]
      );
      return result.rows[0].result;
    };
    const initial={favorites:[],players:0,rating:"G"};
    const first={favorites:["charades"],players:6,rating:"G"};
    const second={favorites:["name-five"],players:0,rating:"PG"};
    assert.deepEqual(await save(first,initial),{saved:true,current:first});
    // Both devices started from initial. Device B's stale write cannot discard A.
    assert.deepEqual(await save(second,initial),{saved:false,current:first});
    const rebased={...first,favorites:["charades","name-five"],rating:"PG"};
    assert.deepEqual(await save(rebased,first),{saved:true,current:rebased});
    // Retrying after a lost response neither toggles nor duplicates a favorite.
    assert.deepEqual(await save(rebased,first),{saved:true,current:rebased});
    assert.deepEqual((await db.query<{p:Prefs}>("select public.party_preferences() as p")).rows[0].p,rebased);
  } finally { await db.close(); }
});
