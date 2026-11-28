begin;

drop function public.party_save_preferences(text[], integer, text);
create function public.party_save_preferences(
  p_favorites text[],
  p_players integer,
  p_rating text,
  p_expected jsonb default '{"favorites":[],"players":0,"rating":"G"}'::jsonb
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := party_private.active_user();
  observed jsonb;
  proposed jsonb;
begin
  if actor is null then raise insufficient_privilege; end if;
  if p_favorites is null or cardinality(p_favorites) > 80 or coalesce(array_ndims(p_favorites),1) <> 1
     or p_players is null or p_players not between 0 and 40
     or p_rating is null or p_rating not in ('G','PG','PG-13')
     or exists (select 1 from unnest(p_favorites) s where s is null or s !~ '^[a-z0-9-]{1,80}$')
     or cardinality(p_favorites) <> (select count(distinct s) from unnest(p_favorites) s)
     or p_expected is null or jsonb_typeof(p_expected) <> 'object' then
    raise invalid_parameter_value using message = 'Invalid game preferences';
  end if;

  -- Create once, including when two devices both make their first edit.
  -- Lock the existing row while deciding whether to write. An adult attestation
  -- stored on this same profile is never overwritten by a preference change.
  insert into party_private.profiles(user_id) values(actor) on conflict (user_id) do nothing;
  select jsonb_build_object('favorites',favorites,'players',players,'rating',rating)
    into observed from party_private.profiles where user_id = actor for update;
  proposed := jsonb_build_object('favorites',p_favorites,'players',p_players,'rating',p_rating);

  if observed = proposed then
    return jsonb_build_object('saved',true,'current',observed);
  end if;
  if observed <> p_expected then
    return jsonb_build_object('saved',false,'current',observed);
  end if;
  update party_private.profiles set favorites=p_favorites,players=p_players,rating=p_rating where user_id=actor;
  return jsonb_build_object('saved',true,'current',proposed);
end;
$$;
revoke all on function public.party_save_preferences(text[],integer,text,jsonb) from public,anon,authenticated;
grant execute on function public.party_save_preferences(text[],integer,text,jsonb) to authenticated;
commit;
