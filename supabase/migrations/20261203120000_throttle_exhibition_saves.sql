create or replace function public.save_exhibition(
  exhibition_id uuid,
  new_title text,
  new_document jsonb,
  expected_revision integer default null
)
returns integer
language plpgsql
security invoker
set search_path = ''
as $$
declare
  saved_revision integer;
begin
  if expected_revision is null then
    insert into public.exhibitions (id, title, document)
      values (exhibition_id, btrim(coalesce(new_title, '')), new_document)
      returning revision into saved_revision;
    return saved_revision;
  end if;

  if exists (
    select 1 from public.exhibitions as recent
      where recent.id = exhibition_id
        and recent.updated_at > now() - interval '1 second'
        and recent.updated_at < now()
  ) then
    raise exception 'the exhibition was saved a moment ago'
      using errcode = 'lock_not_available', hint = 'exhibition_throttled';
  end if;

  update public.exhibitions as saved
    set title = btrim(coalesce(new_title, '')),
      document = new_document,
      revision = saved.revision + 1
    where saved.id = exhibition_id
      and saved.revision = expected_revision
      and saved.deleted_at is null
    returning saved.revision into saved_revision;

  if saved_revision is null then
    if exists (select 1 from public.exhibitions as other where other.id = exhibition_id and other.deleted_at is null) then
      raise exception 'the exhibition was saved by another window'
        using errcode = 'serialization_failure', hint = 'exhibition_revision';
    end if;
    raise exception 'exhibition not found'
      using errcode = 'no_data_found';
  end if;

  return saved_revision;
end;
$$;
