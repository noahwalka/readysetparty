begin;

create table party_private.game_history (
  user_id uuid not null references auth.users(id) on delete cascade,
  slug text not null check (slug ~ '^[a-z0-9-]{1,80}$'),
  last_played_at timestamptz not null check (isfinite(last_played_at)),
  primary key (user_id, slug)
);
alter table party_private.game_history enable row level security;
revoke all on table party_private.game_history from public, anon, authenticated;

create table party_private.game_library_imports (
  user_id uuid not null references auth.users(id) on delete cascade,
  merge_id uuid not null,
  primary key (user_id, merge_id)
);
alter table party_private.game_library_imports enable row level security;
revoke all on table party_private.game_library_imports from public, anon, authenticated;

create function party_private.game_library_for(actor uuid) returns jsonb
language sql stable set search_path = '' as $$
  select jsonb_build_object(
    'favorites', coalesce((select favorites from party_private.profiles where user_id = actor), '{}'::text[]),
    'history', coalesce((
      select jsonb_agg(jsonb_build_object(
        'slug', history.slug,
        'lastPlayedAt', to_char(history.last_played_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
      ) order by history.last_played_at desc, history.slug)
      from party_private.game_history as history where history.user_id = actor
    ), '[]'::jsonb)
  )
$$;

create function public.party_game_library() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare actor uuid := party_private.active_user();
begin
  if not exists (select 1 from auth.users where id = actor and email_confirmed_at is not null) then
    raise insufficient_privilege;
  end if;
  return party_private.game_library_for(actor);
end;
$$;

create function public.party_write_game_library(
  p_owner uuid,
  p_action text,
  p_slug text default null,
  p_saved boolean default null,
  p_last_played_at timestamptz default null,
  p_favorites text[] default '{}'::text[],
  p_history jsonb default '[]'::jsonb,
  p_merge_id uuid default null
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare actor uuid := party_private.active_user();
begin
  if p_owner is distinct from actor
     or not exists (select 1 from auth.users where id = actor and email_confirmed_at is not null) then
    raise insufficient_privilege;
  end if;
  if p_action in ('favorite', 'play') and (p_slug is null or p_slug !~ '^[a-z0-9-]{1,80}$') then
    raise invalid_parameter_value using message = 'Invalid game slug';
  end if;

  -- All mutations use the same profile lock, including first writes and imports.
  -- Keep the existing profile favorites and update only the relevant data.
  insert into party_private.profiles(user_id) values (actor) on conflict (user_id) do nothing;
  perform 1 from party_private.profiles where user_id = actor for update;

  case p_action
    when 'favorite' then
      if p_saved is null then raise invalid_parameter_value; end if;
      if p_saved then
        update party_private.profiles set favorites = array_append(favorites, p_slug)
        where user_id = actor and not p_slug = any(favorites);
      else
        update party_private.profiles set favorites = array_remove(favorites, p_slug)
        where user_id = actor;
      end if;
    when 'play' then
      if p_last_played_at is null or not isfinite(p_last_played_at)
         or p_last_played_at < timestamptz '1970-01-01T00:00:00Z'
         or p_last_played_at > now() + interval '5 minutes' then
        raise invalid_parameter_value using message = 'Invalid play timestamp';
      end if;
      insert into party_private.game_history as history (user_id, slug, last_played_at)
      values (actor, p_slug, p_last_played_at)
      on conflict (user_id, slug) do update
      set last_played_at = greatest(history.last_played_at, excluded.last_played_at);
    when 'clear-history' then
      delete from party_private.game_history where user_id = actor;
    when 'merge' then
      if p_merge_id is null then raise invalid_parameter_value using message = 'Missing import ID'; end if;
      if exists (
        select 1 from party_private.game_library_imports where user_id = actor and merge_id = p_merge_id
      ) then
        return party_private.game_library_for(actor);
      end if;
      if p_favorites is null or cardinality(p_favorites) > 80
         or coalesce(array_ndims(p_favorites), 1) <> 1
         or exists (select 1 from unnest(p_favorites) s where s is null or s !~ '^[a-z0-9-]{1,80}$')
         or p_history is null or jsonb_typeof(p_history) <> 'array' then
        raise invalid_parameter_value using message = 'Invalid library';
      end if;
      if jsonb_array_length(p_history) > 80 or exists (
        select 1 from jsonb_array_elements(p_history) as entry(value)
        where jsonb_typeof(entry.value) <> 'object'
           or jsonb_typeof(entry.value->'slug') is distinct from 'string'
           or entry.value->>'slug' !~ '^[a-z0-9-]{1,80}$'
           or jsonb_typeof(entry.value->'lastPlayedAt') is distinct from 'string'
           or entry.value->>'lastPlayedAt' !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}[.][0-9]{3}Z$'
      ) then
        raise invalid_parameter_value using message = 'Invalid history';
      end if;
      if exists (
        select 1 from jsonb_to_recordset(p_history) as entry(slug text, "lastPlayedAt" timestamptz)
        where entry."lastPlayedAt" < timestamptz '1970-01-01T00:00:00Z'
           or entry."lastPlayedAt" > now() + interval '5 minutes'
      ) then
        raise invalid_parameter_value using message = 'Invalid history timestamp';
      end if;

      update party_private.profiles set favorites = array(
        select slug from unnest(favorites || p_favorites) with ordinality as saved(slug, ordinal)
        group by slug order by min(ordinal)
      ) where user_id = actor;

      insert into party_private.game_history as history (user_id, slug, last_played_at)
      select actor, entry.slug, max(entry."lastPlayedAt")
      from jsonb_to_recordset(p_history) as entry(slug text, "lastPlayedAt" timestamptz)
      group by entry.slug
      on conflict (user_id, slug) do update
      set last_played_at = greatest(history.last_played_at, excluded.last_played_at);
      insert into party_private.game_library_imports (user_id, merge_id) values (actor, p_merge_id);
    else
      raise invalid_parameter_value using message = 'Invalid library action';
  end case;

  if p_action in ('play', 'merge') then
    delete from party_private.game_history as history
    where history.user_id = actor and history.slug in (
      select older.slug from party_private.game_history as older
      where older.user_id = actor order by older.last_played_at desc, older.slug offset 80
    );
  end if;
  return party_private.game_library_for(actor);
end;
$$;

revoke all on function party_private.game_library_for(uuid) from public, anon, authenticated;
revoke all on function public.party_game_library(),
  public.party_write_game_library(uuid, text, text, boolean, timestamptz, text[], jsonb, uuid)
  from public, anon, authenticated;
grant execute on function public.party_game_library(),
  public.party_write_game_library(uuid, text, text, boolean, timestamptz, text[], jsonb, uuid)
  to authenticated;

commit;
