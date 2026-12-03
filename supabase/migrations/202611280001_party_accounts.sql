begin;

-- These tables are deliberately outside the Data API's exposed public schema.
create schema party_private;
revoke all on schema party_private from public, anon, authenticated;

create table party_private.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  adult_confirmed_at timestamptz,
  favorites text[] not null default '{}' check (cardinality(favorites) <= 80),
  players smallint not null default 0 check (players between 0 and 40),
  rating text not null default 'G' check (rating in ('G','PG','PG-13'))
);
create table party_private.revocations (
  session_id uuid primary key references auth.sessions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade
);
alter table party_private.profiles enable row level security;
alter table party_private.revocations enable row level security;
revoke all on all tables in schema party_private from public, anon, authenticated;
-- No direct table grants or permissive RLS policies. Narrow functions own the
-- necessary privileges; every row read/write independently binds to auth.uid().

create function party_private.active_user() returns uuid
language sql stable security definer set search_path = '' as $$
  select u.id from auth.users u
  join auth.sessions s on s.user_id = u.id
  where u.id = auth.uid()
    and s.id::text = auth.jwt()->>'session_id'
    and (s.not_after is null or s.not_after > now())
    and u.deleted_at is null and (u.banned_until is null or u.banned_until <= now())
    and not exists (select 1 from party_private.revocations r where r.session_id = s.id)
$$;

create function public.party_account_state() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id',u.id,'email',u.email,
    'verified',u.email_confirmed_at is not null,
    'adult',u.email_confirmed_at is not null and p.adult_confirmed_at is not null)
  from auth.users u left join party_private.profiles p on p.user_id = u.id
  where u.id = party_private.active_user()
$$;

create function public.party_confirm_adult() returns void
language plpgsql security definer set search_path = '' as $$
declare actor uuid := party_private.active_user();
begin
  if not exists (select 1 from auth.users where id = actor and email_confirmed_at is not null) then
    raise insufficient_privilege using message = 'Verified, active account required';
  end if;
  insert into party_private.profiles (user_id, adult_confirmed_at)
    values (actor, now()) on conflict (user_id) do update
    set adult_confirmed_at = coalesce(party_private.profiles.adult_confirmed_at, excluded.adult_confirmed_at);
end;
$$;

create function public.party_preferences() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare actor uuid := party_private.active_user();
begin
  if actor is null then raise insufficient_privilege; end if;
  return coalesce((select jsonb_build_object('favorites',favorites,'players',players,'rating',rating)
    from party_private.profiles where user_id = actor), '{"favorites":[],"players":0,"rating":"G"}'::jsonb);
end;
$$;

create function public.party_save_preferences(p_favorites text[], p_players integer, p_rating text) returns void
language plpgsql security definer set search_path = '' as $$
declare actor uuid := party_private.active_user();
begin
  if actor is null then raise insufficient_privilege; end if;
  if p_favorites is null or cardinality(p_favorites) > 80 or coalesce(array_ndims(p_favorites),1) <> 1
     or p_players is null or p_players not between 0 and 40
     or p_rating is null or p_rating not in ('G','PG','PG-13')
     or exists (select 1 from unnest(p_favorites) s where s is null or s !~ '^[a-z0-9-]{1,80}$')
     or cardinality(p_favorites) <> (select count(distinct s) from unnest(p_favorites) s) then
    raise invalid_parameter_value using message = 'Invalid game preferences';
  end if;
  insert into party_private.profiles (user_id,favorites,players,rating) values (actor,p_favorites,p_players,p_rating)
    on conflict (user_id) do update set favorites = excluded.favorites, players = excluded.players, rating = excluded.rating;
end;
$$;

create function public.party_revoke_session() returns void
language plpgsql security definer set search_path = '' as $$
begin
  insert into party_private.revocations (session_id,user_id)
    select id,user_id from auth.sessions where user_id = auth.uid() and id::text = auth.jwt()->>'session_id'
    on conflict (session_id) do nothing;
end;
$$;

create function public.party_delete_account() returns void
language plpgsql security definer set search_path = '' as $$
declare actor uuid := party_private.active_user();
begin
  if actor is null then raise insufficient_privilege; end if;
  delete from auth.users where id = actor;
end;
$$;

revoke all on all functions in schema party_private from public,anon,authenticated;
revoke all on function public.party_account_state(),public.party_confirm_adult(),public.party_preferences(),
  public.party_save_preferences(text[],integer,text),public.party_revoke_session(),public.party_delete_account()
  from public,anon,authenticated;
grant execute on function public.party_account_state(),public.party_confirm_adult(),public.party_preferences(),
  public.party_save_preferences(text[],integer,text),public.party_revoke_session(),public.party_delete_account()
  to authenticated;
commit;
