create function public.save_exhibit_draft(
  exhibit_code text,
  draft_name text,
  draft_about text,
  draft_curiosities jsonb
)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  tier_count integer;
begin
  if not (select public.is_admin()) then
    raise exception 'only an admin saves drafts of exhibit texts' using errcode = '42501';
  end if;
  select cardinality(thresholds) into tier_count from public.exhibits where code = exhibit_code;
  if not found then
    raise exception 'there is no exhibit with the code %', exhibit_code
      using errcode = 'PT404', hint = 'no_exhibit';
  end if;
  if jsonb_typeof(draft_curiosities) is distinct from 'array' then
    raise exception 'the curiosities must be a list' using errcode = '22023';
  end if;
  if exists (
    select 1 from jsonb_to_recordset(draft_curiosities) as curiosity (tier integer)
      where curiosity.tier > tier_count
  ) then
    raise exception 'the exhibit % has % tiers, so a curiosity needs a tier from 1 to %',
      exhibit_code, tier_count, tier_count
      using errcode = '22023', hint = 'tier_out_of_range';
  end if;
  if exists (
    select 1 from public.exhibit_texts
      where exhibit = exhibit_code and version = 'published' and name = draft_name and about = draft_about
  ) and (
    select coalesce(jsonb_agg(jsonb_build_object('tier', tier, 'text', text, 'source', source) order by tier), '[]')
      from public.exhibit_curiosities
      where exhibit = exhibit_code and version = 'published'
  ) = (
    select coalesce(
        jsonb_agg(jsonb_build_object('tier', curiosity.tier, 'text', curiosity.text, 'source', curiosity.source)
          order by curiosity.tier),
        '[]')
      from jsonb_to_recordset(draft_curiosities) as curiosity (tier integer, text text, source text)
  ) then
    return false;
  end if;
  delete from public.exhibit_texts where exhibit = exhibit_code and version = 'draft';
  insert into public.exhibit_texts (exhibit, version, name, about)
    values (exhibit_code, 'draft', draft_name, draft_about);
  insert into public.exhibit_curiosities (exhibit, version, tier, text, source)
    select exhibit_code, 'draft', curiosity.tier, curiosity.text, curiosity.source
      from jsonb_to_recordset(draft_curiosities) as curiosity (tier smallint, text text, source text);
  return true;
end;
$$;

revoke all on function public.save_exhibit_draft(text, text, text, jsonb) from public, anon;
grant execute on function public.save_exhibit_draft(text, text, text, jsonb) to authenticated;
