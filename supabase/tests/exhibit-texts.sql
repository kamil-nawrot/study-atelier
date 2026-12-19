\set ON_ERROR_STOP on

begin;

do $$
begin
  assert not exists (
    select 1 from public.exhibits as exhibit
      where not exists (
        select 1 from public.exhibit_texts as texts
          where texts.exhibit = exhibit.code and texts.version = 'published'
      )
  ), 'an exhibit has no published name and description';
  assert not exists (
    select 1 from public.exhibit_curiosities as curiosity
      join public.exhibits as exhibit on exhibit.code = curiosity.exhibit
      where curiosity.tier > cardinality(exhibit.thresholds)
  ), 'a curiosity belongs to a tier its exhibit does not have';
end;
$$;

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'learner@example.test'),
  ('00000000-0000-0000-0000-00000000000c', 'admin@example.test');

insert into public.admins (user_id) values ('00000000-0000-0000-0000-00000000000c');

set local role authenticated;

select set_config('request.jwt.claims',
  '{"sub": "00000000-0000-0000-0000-00000000000c", "role": "authenticated"}', true);

do $$
begin
  assert public.is_admin(), 'a user listed in admins is not an admin';
  assert (select count(*) from public.admins) = 1, 'an admin does not read their own row';

  insert into public.exhibit_texts (exhibit, version, name, about)
    values ('collection', 'draft', 'Draft name', 'Draft about');
  insert into public.exhibit_curiosities (exhibit, version, tier, text, source)
    values ('collection', 'draft', 1, 'Draft curiosity', 'https://example.org/one');
  insert into public.exhibit_texts (exhibit, version, name, about)
    values ('eras', 'draft', 'Discarded name', 'Discarded about');
  insert into public.exhibit_curiosities (exhibit, version, tier, text, source)
    values ('eras', 'draft', 1, 'Discarded curiosity', 'https://example.org/two');

  assert (select count(*) from public.exhibit_texts where version = 'draft') = 2,
    'an admin does not read the drafts';

  update public.exhibit_texts set about = 'Changed draft about' where exhibit = 'collection' and version = 'draft';
  assert found, 'an admin does not change a draft';
  update public.exhibit_texts set about = 'Draft about' where exhibit = 'collection' and version = 'draft';

  begin
    insert into public.exhibit_texts (exhibit, version, name, about)
      values ('memory', 'published', 'Forged', 'Forged');
    raise exception 'an admin writes published exhibit texts directly';
  exception when insufficient_privilege then null;
  end;

  begin
    insert into public.exhibit_curiosities (exhibit, version, tier, text, source)
      values ('memory', 'published', 8, 'Forged', 'https://example.org/forged');
    raise exception 'an admin adds a published curiosity directly';
  exception when insufficient_privilege then null;
  end;

  begin
    update public.exhibit_texts set version = 'published' where exhibit = 'collection' and version = 'draft';
    raise exception 'an admin turns a draft into the published texts without publishing';
  exception when insufficient_privilege then null;
  end;

  update public.exhibit_texts set name = 'Forged' where exhibit = 'memory' and version = 'published';
  assert not found, 'an admin changes the published texts directly';
  update public.exhibit_curiosities set text = 'Forged' where exhibit = 'eras' and version = 'published';
  assert not found, 'an admin changes a published curiosity directly';
  delete from public.exhibit_curiosities where exhibit = 'eras' and version = 'published';
  assert not found, 'an admin deletes a published curiosity directly';
  delete from public.exhibit_texts where exhibit = 'memory' and version = 'published';
  assert not found, 'an admin deletes the published texts directly';
end;
$$;

select set_config('request.jwt.claims',
  '{"sub": "00000000-0000-0000-0000-00000000000a", "role": "authenticated"}', true);

do $$
begin
  assert not public.is_admin(), 'a learner is an admin';
  assert (select count(*) from public.admins) = 0, 'a learner reads the admins';
  assert not exists (select 1 from public.exhibit_texts where version = 'draft'),
    'a learner reads a draft of the exhibit texts';
  assert not exists (select 1 from public.exhibit_curiosities where version = 'draft'),
    'a learner reads a draft curiosity';
  assert (select count(*) from public.exhibit_texts) = (select count(*) from public.exhibits),
    'a learner does not read the published texts of every exhibit';
  assert (select name from public.exhibit_texts where exhibit = 'collection') <> 'Draft name',
    'a learner sees the draft name in place of the published one';

  begin
    insert into public.admins (user_id) values ('00000000-0000-0000-0000-00000000000a');
    raise exception 'a learner makes themselves an admin';
  exception when insufficient_privilege then null;
  end;

  begin
    insert into public.exhibit_texts (exhibit, version, name, about)
      values ('memory', 'draft', 'Forged', 'Forged');
    raise exception 'a learner writes a draft of the exhibit texts';
  exception when insufficient_privilege then null;
  end;

  begin
    insert into public.exhibit_curiosities (exhibit, version, tier, text, source)
      values ('memory', 'published', 8, 'Forged', 'https://example.org/forged');
    raise exception 'a learner adds a curiosity';
  exception when insufficient_privilege then null;
  end;

  update public.exhibit_texts set name = 'Forged' where exhibit = 'collection';
  assert not found, 'a learner changes the published texts';
  update public.exhibit_curiosities set text = 'Forged' where exhibit = 'collection';
  assert not found, 'a learner changes a curiosity';
  delete from public.exhibit_texts where exhibit = 'collection';
  assert not found, 'a learner deletes the published texts';

  begin
    perform public.publish_exhibit('collection');
    raise exception 'a learner publishes an exhibit';
  exception when insufficient_privilege then null;
  end;

  begin
    perform public.discard_exhibit_draft('eras');
    raise exception 'a learner discards a draft';
  exception when insufficient_privilege then null;
  end;
end;
$$;

select set_config('request.jwt.claims',
  '{"sub": "00000000-0000-0000-0000-00000000000c", "role": "authenticated"}', true);

do $$
declare
  published_eras text;
begin
  select name into published_eras from public.exhibit_texts where exhibit = 'eras' and version = 'published';

  perform public.publish_exhibit('collection');
  assert not exists (select 1 from public.exhibit_texts where exhibit = 'collection' and version = 'draft'),
    'publishing keeps the draft';
  assert (select name || ' / ' || about from public.exhibit_texts
      where exhibit = 'collection' and version = 'published') = 'Draft name / Draft about',
    'publishing does not replace the published name and description';
  assert (select array_agg(text order by tier) from public.exhibit_curiosities
      where exhibit = 'collection' and version = 'published') = array['Draft curiosity'],
    'publishing keeps the curiosities of the previous version';
  assert (select count(*) from public.exhibit_texts where exhibit = 'collection') = 1,
    'publishing keeps more than the last published version';

  perform public.discard_exhibit_draft('eras');
  assert not exists (select 1 from public.exhibit_texts where exhibit = 'eras' and version = 'draft'),
    'discarding keeps the draft';
  assert not exists (select 1 from public.exhibit_curiosities where exhibit = 'eras' and version = 'draft'),
    'discarding keeps the draft curiosities';
  assert (select name from public.exhibit_texts where exhibit = 'eras' and version = 'published') = published_eras,
    'discarding changes the published texts';
  assert (select count(*) from public.exhibit_curiosities where exhibit = 'eras' and version = 'published') = 5,
    'discarding removes published curiosities';

  begin
    perform public.publish_exhibit('memory');
    raise exception 'an exhibit without a draft is published';
  exception when sqlstate 'PT404' then null;
  end;
end;
$$;

select set_config('request.jwt.claims',
  '{"sub": "00000000-0000-0000-0000-00000000000a", "role": "authenticated"}', true);

do $$
begin
  assert (select name from public.exhibit_texts where exhibit = 'collection') = 'Draft name',
    'a learner does not see the texts an admin published';
  assert (select count(*) from public.exhibit_curiosities where exhibit = 'collection') = 1,
    'a learner sees curiosities that are no longer published';

  begin
    perform public.save_exhibit_draft('memory', 'Forged', 'Forged', '[]');
    raise exception 'a learner saves a draft';
  exception when insufficient_privilege then null;
  end;
end;
$$;

select set_config('request.jwt.claims',
  '{"sub": "00000000-0000-0000-0000-00000000000c", "role": "authenticated"}', true);

do $$
declare
  published_name text;
  published_about text;
  published_curiosities jsonb;
  tier_count integer;
begin
  select name, about into published_name, published_about
    from public.exhibit_texts where exhibit = 'memory' and version = 'published';
  select coalesce(jsonb_agg(jsonb_build_object('tier', tier, 'text', text, 'source', source) order by tier), '[]')
    into published_curiosities
    from public.exhibit_curiosities where exhibit = 'memory' and version = 'published';
  select cardinality(thresholds) into tier_count from public.exhibits where code = 'memory';

  assert not public.save_exhibit_draft('memory', published_name, published_about, published_curiosities),
    'a draft equal to the published texts is saved';
  assert not exists (select 1 from public.exhibit_texts where exhibit = 'memory' and version = 'draft'),
    'a draft equal to the published texts is written';

  assert public.save_exhibit_draft('memory', 'First draft', 'First about',
      '[{"tier": 1, "text": "One", "source": "https://example.org/one"},
        {"tier": 2, "text": "Two", "source": "https://example.org/two"}]'),
    'a changed draft is not saved';
  assert (select name || ' / ' || about from public.exhibit_texts where exhibit = 'memory' and version = 'draft')
      = 'First draft / First about',
    'the draft does not hold the saved name and description';
  assert (select array_agg(text order by tier) from public.exhibit_curiosities
      where exhibit = 'memory' and version = 'draft') = array['One', 'Two'],
    'the draft does not hold the saved curiosities';

  assert public.save_exhibit_draft('memory', 'Second draft', 'Second about',
      format('[{"tier": %s, "text": "Last", "source": "http://example.org/last"}]', tier_count)::jsonb),
    'a draft is not replaced';
  assert (select array_agg(tier || ':' || text) from public.exhibit_curiosities
      where exhibit = 'memory' and version = 'draft') = array[tier_count || ':Last'],
    'replacing a draft keeps its earlier curiosities';
  assert (select count(*) from public.exhibit_texts where exhibit = 'memory') = 2,
    'saving a draft changes the number of versions of the exhibit';
  assert (select name from public.exhibit_texts where exhibit = 'memory' and version = 'published') = published_name,
    'saving a draft changes the published texts';
  assert (select coalesce(jsonb_agg(jsonb_build_object('tier', tier, 'text', text, 'source', source) order by tier), '[]')
      from public.exhibit_curiosities where exhibit = 'memory' and version = 'published') = published_curiosities,
    'saving a draft changes the published curiosities';

  assert not public.save_exhibit_draft('memory', published_name, published_about, published_curiosities),
    'a draft equal to the published texts replaces an earlier draft';
  assert (select name from public.exhibit_texts where exhibit = 'memory' and version = 'draft') = 'Second draft',
    'a draft equal to the published texts changes an earlier draft';

  begin
    perform public.save_exhibit_draft('memory', 'Broken', 'Broken',
      '[{"tier": 1, "text": "Fine", "source": "https://example.org/fine"},
        {"tier": 1, "text": "Twice", "source": "https://example.org/twice"}]');
    raise exception 'a draft with a repeated tier is saved';
  exception when unique_violation then null;
  end;
  begin
    perform public.save_exhibit_draft('memory', 'Broken', 'Broken',
      '[{"tier": 1, "text": "Fine", "source": "not a link"}]');
    raise exception 'a draft with a source that is not a link is saved';
  exception when check_violation then null;
  end;
  begin
    perform public.save_exhibit_draft('memory', 'Broken', 'Broken',
      format('[{"tier": %s, "text": "Too far", "source": "https://example.org/far"}]', tier_count + 1)::jsonb);
    raise exception 'a curiosity beyond the tiers of the exhibit is saved';
  exception when invalid_parameter_value then null;
  end;
  begin
    perform public.save_exhibit_draft('nowhere', 'Broken', 'Broken', '[]');
    raise exception 'a draft of an unknown exhibit is saved';
  exception when sqlstate 'PT404' then null;
  end;
  assert (select name from public.exhibit_texts where exhibit = 'memory' and version = 'draft') = 'Second draft'
      and (select count(*) from public.exhibit_curiosities where exhibit = 'memory' and version = 'draft') = 1,
    'a refused draft changes the saved draft';
end;
$$;

reset role;
set local role anon;

do $$
begin
  begin
    perform 1 from public.exhibit_texts;
    raise exception 'anon reads the exhibit texts';
  exception when insufficient_privilege then null;
  end;
  begin
    perform 1 from public.exhibit_curiosities;
    raise exception 'anon reads the exhibit curiosities';
  exception when insufficient_privilege then null;
  end;
end;
$$;

rollback;
