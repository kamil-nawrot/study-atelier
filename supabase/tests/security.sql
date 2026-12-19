\set ON_ERROR_STOP on

begin;

create schema security_test;
grant usage on schema security_test to anon, authenticated;

create function security_test.denied(statement text)
returns boolean
language plpgsql
as $$
begin
  execute statement;
  return false;
exception
  when insufficient_privilege or check_violation or foreign_key_violation
    or no_data_found or not_null_violation or restrict_violation or unique_violation then
    return true;
end;
$$;

create function security_test.affected(statement text)
returns bigint
language plpgsql
as $$
declare
  changed bigint;
begin
  execute statement;
  get diagnostics changed = row_count;
  return changed;
end;
$$;

create function security_test.untouched(statement text)
returns boolean
language plpgsql
as $$
declare
  changed bigint;
begin
  execute statement;
  get diagnostics changed = row_count;
  return changed = 0;
exception
  when insufficient_privilege then
    return true;
end;
$$;

create function security_test.seen(statement text)
returns bigint
language plpgsql
as $$
declare
  found bigint;
begin
  execute statement into found;
  return found;
exception
  when insufficient_privilege then
    return 0;
end;
$$;

create function security_test.owned_tables()
returns setof text
language sql
as $$
  select format('public.%I', class.relname)
    from pg_class as class
    where class.relnamespace = 'public'::regnamespace
      and class.relkind in ('r', 'p')
      and exists (
        select 1 from pg_attribute as attribute
          where attribute.attrelid = class.oid and attribute.attname = 'owner_id' and not attribute.attisdropped
      )
    order by class.relname;
$$;

create function security_test.act_as(user_id uuid)
returns void
language sql
as $$
  select set_config('request.jwt.claims', json_build_object('sub', user_id, 'role', 'authenticated')::text, true);
$$;

grant execute on all functions in schema security_test to anon, authenticated;

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'owner-a@example.test'),
  ('00000000-0000-0000-0000-00000000000b', 'owner-b@example.test'),
  ('00000000-0000-0000-0000-00000000000c', 'owner-c@example.test');

do $$
declare
  owner_rule constant text := '(owner_id = ( SELECT auth.uid() AS uid))';
  folder_rule constant text := '(storage.foldername(name))[1] = (( SELECT auth.uid() AS uid))::text';
  admin_draft_rule constant text := '((version = ''draft''::text) AND ( SELECT is_admin() AS is_admin))';
  covered constant text[] := array[
    'keep_alive', 'value_usage', 'card_index', 'period_era_usage', 'style_period_usage', 'merge_category_values',
    'set_period_eras', 'set_style_periods', 'delete_unused_value', 'value_page_content', 'save_era_details',
    'save_value_details', 'record_review', 'record_pair_answer', 'confused_pairs', 'review_counts', 'review_streak', 'term_mentions', 'review_session',
    'review_round', 'review_round_counts', 'review_round_size', 'review_plan', 'review_likeness',
    'unused_images', 'move_artwork_field', 'artwork_field_usage', 'save_artwork', 'import_atelier', 'save_visit',
    'storage_usage', 'delete_account', 'storage_has_room', 'deleted_account_images', 'search_key',
    'duplicate_candidates', 'used_category_values', 'learner_points', 'unlock_exhibits', 'record_free_answers',
    'career_standing', 'note_link_mentions', 'note_link_labels', 'note_link_suggestions', 'atelier_empty',
    'collection_statistics', 'record_right_answer', 'note_gap_artwork', 'artwork_field_type_impact',
    'mastered_artworks', 'save_exhibition', 'record_night_light', 'record_long_look', 'record_giotto_fly',
    'record_legal_read',
    'save_symbol', 'symbol_atlas',
    'set_place_point', 'set_symbol_cover', 'assign_symbol_meaning', 'ensure_city_place',
    'set_exhibition_cover', 'save_flag', 'flag_count', 'record_extra_review', 'extra_round',
    'is_admin', 'publish_exhibit', 'discard_exhibit_draft', 'save_exhibit_draft'
  ];
  table_name text;
  routine record;
  policy record;
begin
  for policy in
    select format('%I.%I', schemaname, tablename) as table_name, policyname, cmd, roles, qual, with_check
      from pg_policies where schemaname = 'public'
  loop
    assert policy.roles = '{authenticated}'::name[],
      format('the policy "%s" on %s is open to roles other than authenticated', policy.policyname, policy.table_name);
    if policy.table_name in (select security_test.owned_tables()) and policy.table_name <> 'public.categories' then
      assert coalesce(policy.qual, owner_rule) = owner_rule and coalesce(policy.with_check, owner_rule) = owner_rule,
        format('the policy "%s" on %s does not keep rows to their owner', policy.policyname, policy.table_name);
    else
      assert policy.cmd = 'SELECT'
        or (coalesce(policy.qual, admin_draft_rule) = admin_draft_rule
          and coalesce(policy.with_check, admin_draft_rule) = admin_draft_rule),
        format('the policy "%s" lets learners change the shared table %s', policy.policyname, policy.table_name);
    end if;
  end loop;

  for table_name in
    select format('public.%I', relname) from pg_class
      where relnamespace = 'public'::regnamespace and relkind in ('r', 'p')
    except select security_test.owned_tables()
    except select distinct format('%I.%I', schemaname, tablename) from pg_policies
      where schemaname = 'public' and cmd <> 'SELECT'
  loop
    assert not has_table_privilege('authenticated', table_name, 'insert,update,delete')
      and not has_any_column_privilege('authenticated', table_name, 'insert,update'),
      format('learners can write to the shared table %s', table_name);
  end loop;

  assert not exists (select 1 from storage.buckets where public), 'a storage bucket is public';
  for policy in
    select policyname, roles, qual, with_check from pg_policies where schemaname = 'storage' and tablename = 'objects'
  loop
    assert policy.roles = '{authenticated}'::name[],
      format('the storage policy "%s" is open to roles other than authenticated', policy.policyname);
    assert (policy.qual is null or strpos(policy.qual, folder_rule) > 0)
      and (policy.with_check is null or strpos(policy.with_check, folder_rule) > 0),
      format('the storage policy "%s" does not keep files to the folder of their owner', policy.policyname);
  end loop;

  for routine in
    select p.oid::regprocedure as signature, p.proname
      from pg_proc as p
      where p.pronamespace = 'public'::regnamespace and not (p.proname = any (covered))
  loop
    raise exception '% has no case in supabase/tests/security.sql', routine.signature;
  end loop;

  assert not has_function_privilege('authenticated', 'public.unused_images()', 'execute'),
    'learners can list the unused images of every atelier';
  assert not has_function_privilege('authenticated', 'public.deleted_account_images()', 'execute'),
    'learners can list the files of deleted accounts';

  for table_name in
    select relname from pg_class
      where relnamespace in ('public'::regnamespace, 'private'::regnamespace)
        and relkind in ('r', 'p') and not relrowsecurity
  loop
    raise exception 'row level security is off on %', table_name;
  end loop;

  for table_name in
    select format('%I.%I', schemaname, tablename) from pg_tables where schemaname in ('public', 'private')
  loop
    assert not has_table_privilege('anon', table_name, 'select,insert,update,delete'),
      format('anon has table privileges on %s', table_name);
  end loop;

  for routine in
    select p.oid::regprocedure as signature, p.proname, p.prosecdef, p.proconfig
      from pg_proc as p
      where p.pronamespace in ('public'::regnamespace, 'private'::regnamespace)
  loop
    assert routine.proconfig is not null and 'search_path=""' = any (routine.proconfig),
      format('%s does not pin an empty search_path', routine.signature);
    assert not has_function_privilege('anon', routine.signature, 'execute')
      or routine.proname = 'keep_alive',
      format('anon can execute %s', routine.signature);
    assert not routine.prosecdef
      or routine.proname in (
        'import_atelier', 'delete_account', 'storage_has_room', 'unlock_exhibits', 'publish_exhibit',
        'discard_exhibit_draft'
      )
      or not has_function_privilege('authenticated', routine.signature, 'execute'),
      format('authenticated can execute the security definer function %s', routine.signature);
  end loop;

  assert not has_schema_privilege('anon', 'private', 'usage')
    and not has_schema_privilege('authenticated', 'private', 'usage'),
    'the private schema is reachable by API roles';
end;
$$;

set local role authenticated;
select security_test.act_as('00000000-0000-0000-0000-00000000000a');

select id, record_number from public.save_artwork(
  '{"title": "Owner A work", "author_unknown": true, "era_code": "early_modern"}',
  '{"author": [], "period": ["Baroque"], "style": ["Tenebrism"]}',
  null,
  '[{"own_image_path": "00000000-0000-0000-0000-00000000000a/plan.jpg", "image_width": 4, "image_height": 3}]'
);

insert into public.category_values (category_code, name) values ('style', 'Unlinked');
insert into public.category_values (category_code, name) values ('author', 'Painter');

insert into public.period_details (value_id, summary)
  select id, 'Period summary' from public.category_values where category_code = 'period';
insert into public.era_details (era_code, summary) values ('early_modern', 'Era summary');
insert into public.glossary_entries (name, category, definition, forms)
  values ('Tympanum', 'architecture', 'A definition', '{tympana}');
insert into public.timeline_events (name, year_from, year_to, description)
  values ('Thirty Years'' War', 1618, 1648, 'A description');
insert into public.profiles (display_name) values ('Owner A');

insert into public.artwork_pins (image_id, x, y, text)
  select id, 0.5, 0.5, 'A pin' from public.artwork_images;

insert into storage.objects (bucket_id, name)
  values ('artwork-images', '00000000-0000-0000-0000-00000000000a/work.jpg');

select public.record_review(
  (select id from public.artworks),
  '{"due": "2026-10-16T10:00:00Z", "stability": 2.3, "difficulty": 5.1, "state": 1, "reps": 1, "lapses": 0, "scheduled_days": 0, "learning_steps": 1, "last_review": "2026-10-16T09:50:00Z", "elapsed_days": 0}',
  '{"mode": "quiz_title", "rating": 2, "correct": true, "answer_ms": 4200}'
);

select public.record_free_answers('2026-10-16T00:00:00Z', 20);
select public.record_right_answer('2026-10-16T00:00:00Z');
select count(*) from public.unlock_exhibits('UTC');

insert into public.artwork_fields (name, kind) values ('Lecture', 'list'), ('Source', 'text');
insert into public.category_values (category_code, name)
  select id::text, 'Baroque class' from public.artwork_fields where name = 'Lecture';
insert into public.artwork_field_entries (artwork_id, field_id, field_kind, text_value)
  select artwork.id, field.id, 'text', 'A source'
    from public.artworks as artwork cross join public.artwork_fields as field
    where field.name = 'Source';

select public.save_visit(
  '{"visited_on": "2026-10-12", "date_precision": "day", "notes": "A note on [x](/atelier/1)"}', 'Visited museum',
  array[(select id from public.artworks)]
);

select public.save_exhibition(
  gen_random_uuid(), 'Owner A story',
  jsonb_build_object('type', 'doc', 'content', jsonb_build_array(jsonb_build_object(
    'type', 'artwork', 'attrs', jsonb_build_object('artworkId', (select id from public.artworks)))))
);

select public.save_symbol('Skull', jsonb_build_array(jsonb_build_object('text', 'transience', 'contexts',
  jsonb_build_array(jsonb_build_object('era_code', 'early_modern')))));
update public.artwork_pins set symbol_id = (select id from public.symbols);
select public.save_flag(jsonb_build_object('symbol_id', (select id from public.symbols), 'reason', 'meaning'));
select public.record_extra_review(null, (select id from public.symbols),
  '{"due": "2026-11-18T08:00:00Z", "stability": 2, "difficulty": 5, "state": 2}',
  '{"mode": "symbol_symbol", "rating": 2, "correct": true}', '2026-11-16T00:00:00Z');

insert into public.category_values (category_code, name) values ('material', 'Oil on canvas'), ('author', 'Sculptor');
insert into public.material_details (value_id, summary)
  select id, 'Material summary' from public.category_values where name = 'Oil on canvas';
insert into public.author_details (value_id, birth_year)
  select id, 1400 from public.category_values where name = 'Sculptor';
insert into public.style_details (value_id, summary)
  select id, 'Style summary' from public.category_values where name = 'Tenebrism';
insert into public.location_details (value_id, place_type)
  select id, 'museum' from public.category_values where name = 'Visited museum';
insert into public.feedback (kind, title) values ('idea', 'Owner A idea');
select public.save_artwork('{"title": "Owner A study", "author_unknown": true}', '{}', null, null, null,
  jsonb_build_array(jsonb_build_object('kind', 'study', 'side', 'from', 'artwork_id',
    (select id from public.artworks where title = 'Owner A work'))));
insert into public.author_relations (from_id, to_id, kind)
  select pupil.id, teacher.id, 'pupil'
    from public.category_values as pupil, public.category_values as teacher
    where pupil.name = 'Sculptor' and teacher.name = 'Painter';

reset role;

do $$
declare
  a constant uuid := '00000000-0000-0000-0000-00000000000a';
  table_name text;
  found bigint;
begin
  for table_name in select security_test.owned_tables() loop
    execute format('select count(*) from %s where owner_id = %L', table_name, a) into found;
    assert found > 0, format('A has no row in %s, so nothing checks that B cannot reach it', table_name);
  end loop;
end;
$$;

do $$
declare
  a constant uuid := '00000000-0000-0000-0000-00000000000a';
  b constant uuid := '00000000-0000-0000-0000-00000000000b';
  a_artwork uuid;
  a_image uuid;
  a_value uuid;
  a_unlinked uuid;
  a_author uuid;
  a_merged uuid;
  a_lecture uuid;
  a_source uuid;
  a_place uuid;
  a_visit uuid;
  a_exhibition uuid;
  a_style uuid;
  a_symbol uuid;
  a_meaning uuid;
  c constant uuid := '00000000-0000-0000-0000-00000000000c';
  table_name text;
  writable_column text;
begin
  select id into a_artwork from public.artworks where owner_id = a and title = 'Owner A work';
  select id into a_image from public.artwork_images where owner_id = a limit 1;
  select id into a_value from public.category_values where owner_id = a and category_code = 'period';
  select id into a_unlinked from public.category_values where owner_id = a and name = 'Unlinked';
  select id into a_author from public.category_values where owner_id = a and name = 'Painter';
  select id into a_lecture from public.artwork_fields where owner_id = a and name = 'Lecture';
  select id into a_source from public.artwork_fields where owner_id = a and name = 'Source';
  select id into a_place from public.category_values where owner_id = a and name = 'Visited museum';
  select id into a_visit from public.visits where owner_id = a;
  select id into a_exhibition from public.exhibitions where owner_id = a;
  select id into a_style from public.category_values where owner_id = a and name = 'Tenebrism';
  select id into a_symbol from public.symbols where owner_id = a;
  select id into a_meaning from public.symbol_meanings where owner_id = a;
  assert a_visit is not null, 'the visit of owner A was not created';
  assert a_exhibition is not null, 'the exhibition of owner A was not created';
  assert a_artwork is not null and a_value is not null, 'fixture for owner A was not created';
  assert a_lecture is not null and a_source is not null, 'fields of owner A were not created';

  set local role authenticated;
  perform security_test.act_as(b);

  for table_name in select security_test.owned_tables() loop
    assert security_test.seen(format('select count(*) from %s where owner_id = %L', table_name, a)) = 0,
      format('B reads rows of A in %s', table_name);
    select coalesce(min(quote_ident(attname)), 'owner_id') into writable_column
      from pg_attribute
      where attrelid = table_name::regclass and attnum > 0 and not attisdropped
        and has_column_privilege('authenticated', attrelid, attname, 'update');
    assert security_test.untouched(format(
      'update %s set %s = %s where owner_id = %L', table_name, writable_column, writable_column, a)),
      format('B updates rows of A in %s', table_name);
    assert security_test.untouched(format('delete from %s where owner_id = %L', table_name, a)),
      format('B deletes rows of A in %s', table_name);
  end loop;

  assert (select count(*) from public.artworks) = 0, 'B reads artworks of A';
  assert (select count(*) from public.category_values) = 0, 'B reads category values of A';
  assert (select count(*) from public.artwork_values) = 0, 'B reads artwork values of A';
  assert (select count(*) from public.artwork_images) = 0, 'B reads artwork images of A';
  assert (select count(*) from public.artwork_pins) = 0, 'B reads pins of A';
  assert (select count(*) from public.artwork_relations) = 0, 'B reads relations of artworks of A';
  assert (select count(*) from public.learner_flags) = 0, 'B reads flags of A';
  assert (select count(*) from public.author_relations) = 0, 'B reads relations of authors of A';
  assert (select count(*) from public.period_eras) = 0, 'B reads period eras of A';
  assert (select count(*) from public.style_periods) = 0, 'B reads style periods of A';
  assert (select count(*) from public.period_details) = 0, 'B reads period details of A';
  assert (select count(*) from public.era_details) = 0, 'B reads era details of A';
  assert (select count(*) from public.glossary_entries) = 0, 'B reads glossary entries of A';
  assert (select count(*) from public.timeline_events) = 0, 'B reads timeline events of A';
  assert (select count(*) from public.visits) = 0, 'B reads visits of A';
  assert (select count(*) from public.visit_artworks) = 0, 'B reads the artworks of visits of A';
  assert (select count(*) from public.exhibitions) = 0, 'B reads exhibitions of A';
  assert (select count(*) from public.exhibition_artworks) = 0, 'B reads the artworks of exhibitions of A';
  assert (select count(*) from public.profiles) = 0, 'B reads the profile of A';
  assert (select count(*) from storage.objects) = 0, 'B reads image objects of A';
  assert (select used_bytes from public.storage_usage()) = 0, 'B counts the files of A as used space';
  assert public.atelier_empty(), 'B sees the atelier of A as filled';
  assert (public.collection_statistics() ->> 'visits')::int = 0
    and public.collection_statistics() -> 'growth' = 'null'::jsonb, 'B sees the statistics of A';
  assert (select count(*) from public.value_usage()) = 0, 'B sees value usage of A';
  assert jsonb_array_length(public.card_index() -> 'values') = 0, 'B sees the card index of A';
  assert (select count(*) from public.used_category_values()) = 0, 'B lists the used values of A';
  assert (select count(*) from public.artwork_fields) = 0, 'B reads artwork fields of A';
  assert (select count(*) from public.artwork_field_entries) = 0, 'B reads field entries of A';
  assert (select count(*) from public.artwork_field_usage()) = 0, 'B sees field usage of A';
  assert public.artwork_field_type_impact(a_source, '{painting}') = 0,
    'B counts the artworks of A with a field of A';
  assert public.mastered_artworks(array[a_artwork]) = 0, 'B counts the mastered artworks of A';
  assert (select count(*) from public.categories) = 5, 'B reads the categories of the fields of A';
  assert (select count(*) from public.term_mentions(array['a'])) = 0, 'B finds the term mentions of A';
  assert (select count(*) from public.note_link_mentions(artwork_number => 1)) = 0,
    'B finds the note links of A';
  assert (select count(*) from public.note_link_labels(visit_id => a_visit)) = 0,
    'B reads the note link labels of A';
  assert (select count(*) from public.note_link_suggestions('#', '')) = 0
    and (select count(*) from public.note_link_suggestions('@', '')) = 0,
    'B gets link suggestions from A';
  assert not (select has_content from public.value_page_content(a_value)),
    'B sees the page content of a value of A';
  assert (select count(*) from public.eras) = 6, 'B cannot read the shared eras';
  assert (select count(*) from public.exhibit_rooms) = 7 and (select count(*) from public.exhibits) = 40,
    'B cannot read the shared exhibit catalogue';
  assert (select count(*) from public.review_cards) = 0, 'B reads review cards of A';
  assert (select count(*) from public.review_log) = 0, 'B reads the review log of A';
  assert (select due + new_available + new_today + with_image from public.review_counts('2026-10-16T00:00:00Z')) = 0,
    'B counts reviews of A';
  assert public.review_streak('2026-10-16T00:00:00Z', 'UTC') = 0, 'B counts the review streak of A';
  assert public.learner_points() = 0, 'B counts the points of A';
  assert (select value from public.unlock_exhibits('UTC') where exhibit = 'collection') = 0,
    'B counts the exhibits of A';
  assert public.review_session('2026-10-16T00:00:00Z') = '[]'::jsonb, 'B builds a session of A';
  assert (public.review_round('2026-10-16T00:00:00Z') ->> 'artworks')::integer = 0, 'B plans a round of A';
  assert public.review_plan('2026-10-16T00:00:00Z') -> 'free' = '[]'::jsonb, 'B plans a free round of A';
  assert public.review_session('2026-10-16T00:00:00Z', 'mixed', 'all', null, 0) = '[]'::jsonb,
    'B builds a free session of A';
  assert public.note_gap_artwork() = '[]', 'B draws a note gap of A';

  assert security_test.affected(format('update public.artworks set title = ''x'' where id = %L', a_artwork)) = 0,
    'B updates an artwork of A';
  assert security_test.affected(format('delete from public.artworks where id = %L', a_artwork)) = 0,
    'B deletes an artwork of A';
  assert security_test.affected(format('update public.category_values set name = ''x'' where id = %L', a_value)) = 0,
    'B renames a value of A';
  assert security_test.affected(format('delete from public.category_values where id = %L', a_value)) = 0,
    'B deletes a value of A';
  assert security_test.affected(format(
    'update public.period_details set summary = ''x'' where value_id = %L', a_value)) = 0,
    'B updates period details of A';
  assert security_test.affected('update public.era_details set summary = ''x''') = 0,
    'B updates era details of A';
  assert security_test.affected('update public.review_cards set due = now()') = 0,
    'B reschedules a review card of A';
  assert security_test.affected('update public.glossary_entries set definition = ''x''') = 0,
    'B updates a glossary entry of A';
  assert security_test.affected('delete from public.glossary_entries') = 0,
    'B deletes a glossary entry of A';
  assert security_test.affected('update public.timeline_events set name = ''x''') = 0,
    'B updates a timeline event of A';
  assert security_test.affected('update public.profiles set display_name = ''x''') = 0,
    'B updates the profile of A';
  assert security_test.affected('update public.artwork_fields set name = ''x''') = 0,
    'B renames an artwork field of A';
  assert security_test.affected('delete from public.artwork_fields') = 0,
    'B deletes an artwork field of A';
  assert security_test.affected('delete from public.artwork_field_entries') = 0,
    'B deletes field entries of A';
  assert security_test.affected('delete from public.timeline_events') = 0,
    'B deletes a timeline event of A';
  assert security_test.affected('update public.visits set notes = ''x''') = 0,
    'B updates a visit of A';
  assert security_test.affected('delete from public.visits') = 0,
    'B deletes a visit of A';
  assert security_test.affected('delete from public.visit_artworks') = 0,
    'B removes artworks from a visit of A';

  assert security_test.denied(format(
    'insert into public.artworks (owner_id, title, author_unknown) values (%L, ''Forged'', true)', a)),
    'B inserts an artwork owned by A';
  assert security_test.denied(format(
    'insert into public.artwork_values (artwork_id, value_id) values (%L, %L)', a_artwork, a_unlinked)),
    'B links a value to an artwork of A';
  assert security_test.denied(format(
    'insert into public.glossary_entries (owner_id, name, category) values (%L, ''Forged'', ''general'')', a)),
    'B inserts a glossary entry owned by A';
  assert security_test.denied(format(
    'insert into public.timeline_events (owner_id, name, year_to) values (%L, ''Forged'', 1500)', a)),
    'B inserts a timeline event owned by A';
  assert security_test.denied(format(
    'insert into public.profiles (owner_id, display_name) values (%L, ''Forged'')', a)),
    'B inserts a profile owned by A';
  assert security_test.denied(format(
    'insert into public.profiles (avatar_path) values (%L)', a || '/avatar-' || gen_random_uuid() || '.jpg')),
    'B sets an avatar in the folder of A';
  assert security_test.denied(format(
    'insert into public.feedback (owner_id, kind, title) values (%L, ''bug'', ''Forged'')', a)),
    'B sends feedback owned by A';
  assert security_test.denied(format(
    'insert into public.period_eras (value_id, era_code) values (%L, ''modern'')', a_value)),
    'B adds an era to a period of A';
  assert security_test.denied(format(
    'insert into public.category_values (category_code, name) values (%L, ''Forged'')', a_lecture)),
    'B adds a value to a list field of A';
  assert security_test.denied(format(
    'insert into public.artwork_field_entries (artwork_id, field_id, field_kind, text_value) values (%L, %L, ''text'', ''Forged'')',
    a_artwork, a_source)),
    'B fills in a field of A';
  assert security_test.denied(format(
    'insert into public.artwork_fields (owner_id, name, kind) values (%L, ''Forged'', ''text'')', a)),
    'B inserts an artwork field owned by A';
  assert security_test.denied(format('select public.move_artwork_field(%L, 1)', a_lecture)),
    'B moves an artwork field of A';
  perform public.save_artwork('{"title": "B work", "author_unknown": true}',
    jsonb_build_object('author', '[]'::jsonb), null, null, jsonb_build_object(a_source::text, 'Forged'));
  assert (select count(*) from public.artwork_field_entries) = 0,
    'B fills in a field of A through save_artwork';
  perform public.save_artwork('{"title": "B list", "author_unknown": true}',
    jsonb_build_object('author', '[]'::jsonb, a_lecture::text, '["Forged"]'::jsonb));
  assert not exists (select 1 from public.category_values where name = 'Forged'),
    'B adds a value to a list field of A through save_artwork';
  assert security_test.denied(format(
    'insert into public.style_details (value_id, summary) values (%L, ''Forged'')', a_unlinked)),
    'B adds details to a value of A';
  assert security_test.denied(format(
    'select public.save_value_details(%L, ''{"summary": "Forged"}'')', a_value)),
    'B saves details of a value of A through save_value_details';
  perform public.save_era_details('early_modern', '{"summary": "B era"}');
  assert (select count(*) from public.era_details) = 1, 'B does not get era details of their own';
  assert security_test.denied(format(
    'select public.save_artwork(''{"title": "Overwrite", "author_unknown": true}'', ''{}'', %L)', a_artwork)),
    'B overwrites an artwork of A through save_artwork';
  assert security_test.denied(format('select public.merge_category_values(%L, %L)', a_value, a_value)),
    'B merges values of A';
  assert security_test.denied(format('select public.delete_unused_value(%L)', a_value)),
    'B deletes a value of A through delete_unused_value';
  assert security_test.denied(format('select public.set_period_eras(%L, ''{modern}'')', a_value)),
    'B changes the eras of a period of A';
  assert security_test.denied(format(
    'select public.record_review(%L, ''{"due": "2026-10-17T00:00:00Z", "stability": 1, "difficulty": 1, "state": 2, "reps": 1, "lapses": 0, "scheduled_days": 1, "learning_steps": 0}'', ''{"mode": "flashcard", "rating": 3}'')',
    a_artwork)),
    'B records a review of an artwork of A';

  assert security_test.denied(format(
    'insert into storage.objects (bucket_id, name) values (''artwork-images'', ''%s/forged.jpg'')', a)),
    'B uploads into the folder of A';
  assert security_test.denied(
    'insert into storage.objects (bucket_id, name) values (''artwork-images'', ''loose.jpg'')'),
    'B uploads outside of any folder';
  assert security_test.denied(format(
    'insert into public.artwork_images (artwork_id, position, own_image_url) values (%L, 1, ''https://example.com/b.jpg'')',
    a_artwork)),
    'B adds an image to an artwork of A';
  assert security_test.denied(format(
    'select public.save_artwork(''{"title": "Mine", "author_unknown": true}'', ''{}'', null, ''[{"own_image_path": "%s/plan.jpg"}]'')',
    a)),
    'B points an extra image at an image of A';
  assert security_test.affected('delete from public.artwork_images') = 0, 'B deletes artwork images of A';
  assert security_test.denied(format(
    'insert into public.artwork_pins (image_id, x, y, text) values (%L, 0.5, 0.5, ''Forged'')', a_image)),
    'B pins a detail on an image of A';
  assert security_test.affected('update public.artwork_pins set x = 0') = 0, 'B moves pins of A';
  assert security_test.denied(format(
    'insert into public.visits (place_id, visited_on, date_precision) values (%L, ''2026-10-12'', ''day'')', a_place)),
    'B logs a visit to a place of A';
  assert security_test.denied(format(
    'insert into public.visits (owner_id, place_id, visited_on, date_precision) values (%L, %L, ''2026-10-12'', ''day'')',
    a, a_place)),
    'B inserts a visit owned by A';
  assert security_test.denied(format(
    'insert into public.visit_artworks (visit_id, artwork_id) values (%L, %L)', a_visit, a_artwork)),
    'B adds an artwork to a visit of A';
  assert security_test.denied(format(
    'select public.save_visit(''{"visited_on": "2026-10-12", "date_precision": "day"}'', ''Mine'', ''{}'', %L)',
    a_visit)),
    'B overwrites a visit of A through save_visit';
  assert security_test.denied(format(
    'select public.save_visit(''{"visited_on": "2026-10-12", "date_precision": "day"}'', ''Mine'', ''{%s}'')',
    a_artwork)),
    'B adds an artwork of A to a visit through save_visit';
  assert security_test.denied(format(
    'select public.save_exhibition(%L, ''Mine'', ''{"type": "doc", "content": []}'', 1)', a_exhibition)),
    'B overwrites an exhibition of A through save_exhibition';
  assert security_test.denied(format(
    'select public.save_exhibition(%L, ''Mine'', ''{"type": "doc", "content": []}'')', a_exhibition)),
    'B creates an exhibition over one of A through save_exhibition';
  assert security_test.denied(format('select public.set_exhibition_cover(%L)', a_exhibition)),
    'B changes the poster of an exhibition of A through set_exhibition_cover';
  assert security_test.denied(format(
    'select public.save_symbol(''Mine'', ''[]'', %L)', a_symbol)),
    'B renames a symbol of A through save_symbol';
  assert security_test.denied(format(
    'select public.save_flag(jsonb_build_object(''symbol_id'', %L::uuid, ''reason'', ''meaning''))', a_symbol)),
    'B flags a symbol of A through save_flag';
  assert security_test.denied(format('select public.set_symbol_cover(%L)', a_symbol)),
    'B changes the main detail of a symbol of A through set_symbol_cover';
  assert security_test.denied(format('select public.assign_symbol_meaning(%L, ''{}'')', a_meaning)),
    'B moves the details of a meaning of A through assign_symbol_meaning';
  assert (select count(*) from public.symbol_atlas()) = 0, 'B sees the symbol atlas of A';
  assert public.extra_round(now()) = '{"terms": [], "symbols": [], "events": []}'::jsonb,
    'B gets the terms, symbols or events of A through extra_round';
  perform public.set_place_point(a_place, 48.86, 2.34, 'Q19675');
  assert security_test.denied(format(
    'insert into public.exhibitions (owner_id, title) values (%L, ''Forged'')', a)),
    'B inserts an exhibition owned by A';
  assert security_test.denied(format(
    'insert into public.exhibition_artworks (exhibition_id, artwork_id, position) values (%L, %L, 1)',
    a_exhibition, a_artwork)),
    'B writes the artworks of an exhibition directly';
  assert security_test.affected('delete from public.artwork_pins') = 0, 'B deletes pins of A';
  assert (select count(*) from public.period_era_usage()) = 0, 'B sees the eras of the periods of A';
  assert (select count(*) from public.style_period_usage()) = 0, 'B sees the periods of the styles of A';
  assert security_test.denied(format('select public.set_style_periods(%L, ''{%s}'')', a_style, a_value)),
    'B links a period to a style of A';

  perform set_config('storage.allow_delete_query', 'true', true);
  assert security_test.untouched(format(
    'update storage.objects set metadata = metadata where name like %L', a || '/%')),
    'B overwrites image objects of A';
  assert security_test.untouched(format('delete from storage.objects where name like %L', a || '/%')),
    'B deletes image objects of A';
  perform set_config('storage.allow_delete_query', 'false', true);

  perform security_test.act_as(c);

  assert security_test.denied(format('select public.import_atelier(%L)', jsonb_build_object(
    'artwork_values', jsonb_build_array(jsonb_build_object('artwork_id', a_artwork, 'value_id', a_value))))),
    'C links values to an artwork of A through import_atelier';
  assert security_test.denied(format('select public.import_atelier(%L)', jsonb_build_object(
    'artwork_pins', jsonb_build_array(jsonb_build_object('image_id', a_image, 'x', 0.5, 'y', 0.5, 'text', 'Forged'))))),
    'C pins a detail on an image of A through import_atelier';
  assert security_test.denied(format('select public.import_atelier(%L)', jsonb_build_object(
    'visit_artworks', jsonb_build_array(jsonb_build_object('visit_id', a_visit, 'artwork_id', a_artwork))))),
    'C adds an artwork of A to a visit of A through import_atelier';
  assert security_test.denied(format('select public.import_atelier(%L)', jsonb_build_object(
    'artworks', jsonb_build_array(jsonb_build_object(
      'id', '00000000-0000-0000-0000-0000000000c1', 'record_number', 1, 'title', 'Imported', 'author_unknown', true)),
    'artwork_images', jsonb_build_array(jsonb_build_object(
      'artwork_id', '00000000-0000-0000-0000-0000000000c1', 'position', 1,
      'own_image_path', a || '/plan.jpg'))))),
    'C points an imported image at a file of A';
  assert security_test.denied(format('select public.import_atelier(%L)', jsonb_build_object(
    'artworks', jsonb_build_array(jsonb_build_object(
      'id', a_artwork, 'record_number', 1, 'title', 'Taken over', 'author_unknown', true))))),
    'C takes over an artwork of A through import_atelier';

  perform security_test.act_as(a);

  assert (select count(*) from public.glossary_entries) = 1, 'A does not see their glossary entry';
  assert (select display_name from public.profiles) = 'Owner A', 'A does not see their profile';
  assert not security_test.denied('update public.profiles set display_name = ''Renamed A'''),
    'A cannot rename themselves';
  assert security_test.denied('update public.profiles set display_name = '''''),
    'A gives themselves an empty name';
  assert security_test.denied('update public.profiles set display_name = '' Padded '''),
    'A gives themselves a padded name';
  assert security_test.denied(format('update public.profiles set display_name = %L', repeat('x', 61))),
    'A gives themselves a name over 60 characters';
  assert security_test.denied('update public.profiles set avatar_path = ''elsewhere/photo.jpg'''),
    'A points the avatar at a path that is not an avatar';
  assert security_test.denied(format(
    'update public.profiles set avatar_path = %L', b || '/avatar-' || gen_random_uuid() || '.jpg')),
    'A points the avatar at the folder of B';
  assert not security_test.denied(format(
    'update public.profiles set avatar_path = %L', a || '/avatar-' || gen_random_uuid() || '.jpg')),
    'A cannot set their own avatar';
  assert not security_test.denied(
    'insert into public.profiles (display_name) values (''Upserted A'') on conflict (owner_id) do update set display_name = excluded.display_name'),
    'A cannot save their existing profile with an upsert';
  assert (select display_name from public.profiles) = 'Upserted A', 'the upsert of A does not change their name';
  assert security_test.denied('update public.profiles set owner_id = gen_random_uuid()'),
    'A moves their profile to another owner';
  assert security_test.denied('delete from public.profiles'), 'A deletes their profile';
  assert not security_test.denied(
    'insert into public.glossary_entries (name, category, forms) values (''Sfumato'', ''technique'', ''{sfumata,sfumatem}'')'),
    'A cannot add a glossary entry';
  assert security_test.denied(
    'insert into public.glossary_entries (name, category) values (''tympanum'', ''architecture'')'),
    'A adds a glossary entry whose name differs only in letter case';
  assert security_test.denied(
    'insert into public.glossary_entries (name, category) values (''Fresco'', ''fresco'')'),
    'A gives a glossary entry a category that does not exist';
  assert security_test.denied(
    'insert into public.glossary_entries (name, category) values ('' Padded '', ''general'')'),
    'A adds a glossary entry with a padded name';
  assert security_test.denied(
    'insert into public.glossary_entries (name, category, definition) values (''Blank'', ''general'', '''')'),
    'A adds a glossary entry with an empty definition';
  assert security_test.denied(
    'insert into public.glossary_entries (name, category, forms) values (''Blank forms'', ''general'', ''{a,""}'')'),
    'A adds a glossary entry with an empty form';
  assert not security_test.denied(
    'insert into public.glossary_entries (name, kind, category, synonyms, sort_name) values (''Lorenzo de Medici'', ''figure'', ''patron'', ''{Lorenzo Wspaniały}'', ''Medici, Lorenzo de'')'),
    'A cannot add a glossary entry with synonyms and a sort name';
  assert security_test.denied(
    'insert into public.glossary_entries (name, category, synonyms) values (''Blank synonyms'', ''general'', ''{a,""}'')'),
    'A adds a glossary entry with an empty synonym';
  assert security_test.denied(
    'insert into public.glossary_entries (name, category, sort_name) values (''Padded sort'', ''general'', '' Sort '')'),
    'A adds a glossary entry with a padded sort name';
  assert security_test.denied(
    'insert into public.glossary_entries (name, category, sort_name) values (''Blank sort'', ''general'', '''')'),
    'A adds a glossary entry with an empty sort name';
  assert security_test.denied(
    'insert into public.glossary_entries (name, category, source_title) values (''Half source'', ''general'', ''Title'')'),
    'A adds a glossary entry with a half-filled source';
  assert security_test.denied(
    'insert into public.glossary_entries (name, category, source_title, source_url, source_licence, source_fetched_on) values (''Insecure'', ''general'', ''Title'', ''http://pl.wikipedia.org/wiki/Title'', ''CC BY-SA 4.0'', ''2026-10-17'')'),
    'A adds a glossary entry with a source address that is not https';
  assert not security_test.denied(
    'insert into public.glossary_entries (name, category, definition, source_title, source_url, source_licence, source_fetched_on) values (''Whole source'', ''general'', ''Text'', ''Title'', ''https://pl.wikipedia.org/wiki/Title'', ''CC BY-SA 4.0'', ''2026-10-17'')'),
    'A cannot add a glossary entry with a whole source';
  assert security_test.denied('update public.glossary_entries set owner_id = gen_random_uuid()'),
    'A changes the owner of a glossary entry';
  assert security_test.denied('update public.glossary_entries set created_at = now()'),
    'A changes when a glossary entry was created';

  assert (select count(*) from public.timeline_events) = 1, 'A does not see their timeline event';
  assert not security_test.denied(
    'insert into public.timeline_events (name, year_to, year_approximate) values (''Birth of Jesus'', -4, true)'),
    'A cannot add a timeline event with a single year';
  assert not security_test.denied(
    'insert into public.timeline_events (name, year_from, year_to) values (''Pax Romana'', -27, 180)'),
    'A cannot add a timeline event across the turn of the eras';
  assert security_test.denied(
    'insert into public.timeline_events (name) values (''Undated'')'),
    'A adds a timeline event without a year';
  assert security_test.denied(
    'insert into public.timeline_events (name, year_to) values (''Year zero'', 0)'),
    'A adds a timeline event in the year 0';
  assert security_test.denied(
    'insert into public.timeline_events (name, year_from, year_to) values (''Backwards'', 1815, 1803)'),
    'A adds a timeline event that ends before it starts';
  assert security_test.denied(
    'insert into public.timeline_events (name, year_from, year_to) values (''Same year'', 1648, 1648)'),
    'A adds a timeline event whose span starts and ends in the same year';
  assert security_test.denied(
    'insert into public.timeline_events (name, year_to) values ('' Padded '', 1500)'),
    'A adds a timeline event with a padded name';
  assert security_test.denied(
    'insert into public.timeline_events (name, year_to, description) values (''Blank'', 1500, '''')'),
    'A adds a timeline event with an empty description';
  assert security_test.denied(format(
    'insert into public.timeline_events (name, year_to, description) values (''Long'', 1500, %L)', repeat('a', 301))),
    'A adds a timeline event with a description over 300 characters';
  assert security_test.denied(format(
    'insert into public.timeline_events (name, year_to) values (%L, 1500)', repeat('a', 121))),
    'A adds a timeline event with a name over 120 characters';
  assert security_test.denied(
    'insert into public.timeline_events (name, year_to, source_title) values (''Half source'', 1500, ''Title'')'),
    'A adds a timeline event with a half-filled source';
  assert security_test.denied(
    'insert into public.timeline_events (name, year_to, source_title, source_url, source_licence, source_fetched_on) values (''Insecure'', 1500, ''Title'', ''http://pl.wikipedia.org/wiki/Title'', ''CC BY-SA 4.0'', ''2026-10-21'')'),
    'A adds a timeline event with a source address that is not https';
  assert not security_test.denied(
    'insert into public.timeline_events (name, year_to, description, source_title, source_url, source_licence, source_fetched_on) values (''Whole source'', 1500, ''Text'', ''Title'', ''https://pl.wikipedia.org/wiki/Title'', ''CC BY-SA 4.0'', ''2026-10-21'')'),
    'A cannot add a timeline event with a whole source';
  assert security_test.denied('update public.timeline_events set owner_id = gen_random_uuid()'),
    'A changes the owner of a timeline event';
  assert security_test.denied('update public.timeline_events set created_at = now()'),
    'A changes when a timeline event was created';

  assert not security_test.denied(
    'insert into public.feedback (kind, title, description) values (''bug'', ''Broken filter'', ''Details'')'),
    'A cannot send feedback';
  assert not security_test.denied(
    'insert into public.feedback (kind, title) values (''idea'', ''Dark mode'')'),
    'A cannot send feedback without a description';
  assert not security_test.denied(
    'insert into public.feedback (kind, title, browser) values (''bug'', ''Slow wall'', ''Firefox'')'),
    'A cannot send the browser with feedback';
  assert security_test.denied(
    'insert into public.feedback (kind, title, notified_at) values (''bug'', ''Forged'', now())'),
    'A marks feedback as already sent';
  assert security_test.denied('update public.feedback set notified_at = now()'),
    'A marks feedback as sent';
  assert security_test.denied('select * from public.feedback'), 'A reads feedback';
  assert security_test.denied('update public.feedback set title = ''x'''), 'A updates feedback';
  assert security_test.denied('delete from public.feedback'), 'A deletes feedback';
  assert security_test.denied(
    'insert into public.feedback (kind, title) values (''question'', ''Wrong kind'')'),
    'A sends feedback of an unknown kind';
  assert security_test.denied(
    'insert into public.feedback (kind, title) values (''bug'', '' Padded '')'),
    'A sends feedback with a padded title';
  assert security_test.denied(
    'insert into public.feedback (kind, title) values (''bug'', '''')'),
    'A sends feedback with an empty title';
  assert security_test.denied(
    'insert into public.feedback (kind, title, description) values (''bug'', ''Blank'', '''')'),
    'A sends feedback with an empty description';
  assert security_test.denied(
    format('insert into public.feedback (kind, title) values (''bug'', %L)', repeat('x', 121))),
    'A sends feedback with a title over 120 characters';
  assert security_test.denied(
    format('insert into public.feedback (kind, title, description) values (''bug'', ''Long'', %L)', repeat('x', 4001))),
    'A sends feedback with a description over 4000 characters';

  assert security_test.denied('update public.artworks set owner_id = gen_random_uuid()'),
    'A changes the owner of an artwork';
  assert security_test.denied('update public.artworks set record_number = 99'),
    'A changes the record number of an artwork';
  assert security_test.denied('insert into public.artworks (record_number, title, author_unknown) values (99, ''x'', true)'),
    'A chooses a record number';
  assert security_test.denied(
    'select public.save_artwork(''{"title": "Span", "author_unknown": true, "year_from": 1503}'', ''{}'')'),
    'A saves a year span without an end year';
  assert security_test.denied(
    'select public.save_artwork(''{"title": "Span", "author_unknown": true, "year_from": 1519, "year_to": 1503}'', ''{}'')'),
    'A saves a year span that ends before it starts';
  assert not security_test.denied(
    'select public.save_artwork(''{"title": "Span", "author_unknown": true, "year_from": -50, "year_to": 20}'', ''{}'')'),
    'A cannot save a year span across the turn of the eras';
  assert security_test.denied(format(
    'insert into public.style_details (value_id, summary) values (%L, ''Wrong kind'')', a_value)),
    'A adds style details to a period';
  assert security_test.denied(format(
    'insert into public.period_details (value_id, category_code) values (%L, ''style'')', a_unlinked)),
    'A sets the kind of a details row';
  assert security_test.denied(format(
    'update public.period_details set summary = repeat(''x'', 301) where value_id = %L', a_value)),
    'A saves a summary longer than 300 characters';
  assert security_test.denied(format(
    'update public.period_details set summary = '''' where value_id = %L', a_value)),
    'A saves an empty summary';
  assert security_test.denied(format(
    'insert into public.author_details (value_id, birth_year, death_year) values (%L, 1519, 1452)', a_author)),
    'A saves an author who dies before being born';
  assert security_test.denied(format(
    'insert into public.author_details (value_id, own_image_path) values (%L, ''%s/portrait.jpg'')', a_author, b)),
    'A points a portrait at the folder of B';
  assert security_test.denied(format(
    'insert into public.location_details (value_id, place_type) values (%L, ''garden'')', a_author)),
    'A saves location details for an author';
  assert security_test.denied('insert into public.era_details (era_code) values (''forged'')'),
    'A saves details of an era that does not exist';

  perform public.save_artwork(
    '{"title": "Catalogue work", "author_unknown": true}',
    '{"author": [], "location": ["Luwr"]}');
  perform public.save_artwork(
    '{"title": "Own place work", "author_unknown": true}',
    '{"author": [], "location": ["Cellar"]}');
  assert (select country_code from public.location_details as details
      join public.category_values as value on value.id = details.value_id where value.name = 'Luwr') = 'FR',
    'a museum from the catalogue does not bring its country';
  assert (select place_type from public.location_details as details
      join public.category_values as value on value.id = details.value_id where value.name = 'Luwr') = 'museum',
    'a museum from the catalogue is not a museum';
  assert (select catalogue_wikidata_id from public.location_details as details
      join public.category_values as value on value.id = details.value_id where value.name = 'Luwr') = 'Q19675',
    'a museum from the catalogue does not remember where it came from';
  assert not exists (select 1 from public.location_details as details
      join public.category_values as value on value.id = details.value_id where value.name = 'Cellar'),
    'a place missing from the catalogue gets details';
  assert not exists (select 1 from public.location_details as details
      join public.category_values as value on value.id = details.value_id
      where value.name = 'Visited museum' and details.latitude is not null),
    'B sets the point of a place of A through set_place_point';
  assert (select count(*) from public.catalogue_museums) > 100, 'A does not read the museum catalogue';
  assert security_test.denied('insert into public.announcements (body) values (''Forged'')'),
    'A adds an announcement';
  assert security_test.denied('update public.announcements set body = ''Changed'''),
    'A changes an announcement';
  assert security_test.denied('delete from public.announcements'), 'A deletes announcements';
  assert security_test.denied('insert into public.catalogue_museums (wikidata_id, name, country_code) values (''Q1'', ''Forged'', ''FR'')'),
    'A adds a museum to the catalogue';
  assert security_test.denied('update public.catalogue_museums set country_code = ''PL'''),
    'A changes a museum in the catalogue';
  assert security_test.denied('delete from public.catalogue_museums'),
    'A deletes a museum from the catalogue';
  assert security_test.denied(format(
    'insert into public.location_details (value_id, catalogue_wikidata_id) values (%L, ''Q404'')',
    (select id from public.category_values where name = 'Cellar'))),
    'A points a place at a museum that is not in the catalogue';
  assert not security_test.denied(format(
    'insert into public.author_details (value_id, birth_year, death_year, years_approximate) values (%L, -480, -430, true)', a_author)),
    'A cannot save the years of life of an author';

  perform security_test.affected(format(
    'insert into public.style_details (value_id, summary) values (%L, ''Style summary'')', a_unlinked));
  perform public.delete_unused_value(a_unlinked);
  assert (select count(*) from public.style_details where value_id = a_unlinked) = 0,
    'deleting a value keeps its details';

  assert (select has_content from public.value_page_content(a_value)), 'A does not see their page content';
  assert security_test.denied(format(
    'update public.period_details set notes = '''' where value_id = %L', a_value)),
    'A saves empty notes';

  insert into public.category_values (category_code, name) values ('period', 'Merged') returning id into a_merged;
  insert into public.period_details (value_id, summary) values (a_merged, 'Merged summary');
  update public.artworks set notes = format('See [Merged](/atelier/values/period/%s) and [x](/atelier/12).', a_merged)
    where id = a_artwork;
  update public.period_details set notes = format('Also [Merged](/atelier/values/period/%s).', a_merged)
    where value_id = a_value;
  update public.era_details set notes = format('Era [Merged](/atelier/values/period/%s).', a_merged)
    where era_code = 'early_modern';
  perform public.merge_category_values(a_merged, a_value);
  assert (select notes from public.artworks where id = a_artwork)
      = format('See [Merged](/atelier/values/period/%s) and [x](/atelier/12).', a_value),
    'merging rewrites links to the merged value in artwork notes';
  assert (select notes from public.period_details where value_id = a_value)
      = format('Also [Merged](/atelier/values/period/%s).', a_value),
    'merging rewrites links to the merged value in value notes';
  assert (select notes from public.era_details where era_code = 'early_modern')
      = format('Era [Merged](/atelier/values/period/%s).', a_value),
    'merging rewrites links to the merged value in era notes';
  assert (select array_agg(summary) from public.period_details) = array['Period summary'],
    'merging keeps the details of the merged value or drops those of the kept one';

  perform public.save_value_details(a_value, '{"notes": "Period notes"}');
  assert (select summary from public.period_details where value_id = a_value) = 'Period summary',
    'save_value_details clears a field it was not given';
  perform public.save_value_details(a_value, '{"summary": "  "}');
  assert (select summary from public.period_details where value_id = a_value) is null,
    'save_value_details keeps a blank summary';
  perform public.save_value_details(a_value, '{"summary": "Period summary"}');
  perform public.save_value_details(a_author, '{"death_year": 1519, "sort_name": "Painter, The"}');
  assert (select birth_year from public.author_details where value_id = a_author) = -480,
    'save_value_details clears the year of birth of an author';
  assert security_test.denied(format(
    'select public.save_value_details(%L, ''{"summary": "%s"}'')', a_value, repeat('x', 301))),
    'A saves a summary longer than 300 characters through save_value_details';
  perform public.save_era_details('early_modern', '{"notes": "Era notes"}');
  assert (select summary from public.era_details where era_code = 'early_modern') = 'Era summary',
    'save_era_details clears a field it was not given';

  assert security_test.denied('insert into public.categories (code, multiple, position) values (''forged'', true, 99)'),
    'A adds a category';
  assert security_test.denied('update public.categories set multiple = false'),
    'A changes a category';
  assert security_test.denied('update public.artwork_fields set kind = ''flag'''),
    'A changes the kind of an artwork field';
  assert security_test.denied('update public.artwork_fields set multiple = true'),
    'A changes the number of values of an artwork field';
  assert security_test.denied('update public.artwork_fields set owner_id = gen_random_uuid()'),
    'A changes the owner of an artwork field';
  assert security_test.denied(format(
    'insert into public.artwork_field_entries (artwork_id, field_id, field_kind) values (%L, %L, ''flag'')',
    a_artwork, a_lecture)),
    'A ticks a list field';
  assert security_test.denied(
    'insert into public.artwork_fields (name, kind) values (''Padded '', ''text'')'),
    'A adds an artwork field with a padded name';
  assert security_test.denied(format(
    'insert into public.artwork_fields (name, kind) values (%L, ''text'')', repeat('x', 61))),
    'A adds an artwork field with a name over 60 characters';
  assert security_test.denied(format(
    'insert into public.artwork_fields (name, description, kind) values (''Long'', %L, ''text'')', repeat('x', 151))),
    'A adds an artwork field with a description over 150 characters';
  assert security_test.denied(
    'insert into public.artwork_fields (name, kind) values (''Number'', ''number'')'),
    'A adds an artwork field of an unknown kind';
  assert security_test.denied('update public.eras set position = 99'), 'A changes an era';
  assert security_test.denied('update public.exhibits set thresholds = ''{1}'''), 'A changes an exhibit';
  assert security_test.denied('insert into public.exhibit_rooms (code, position) values (''forged'', 99)'),
    'A adds an exhibit room';
  assert security_test.denied('insert into public.artwork_types (code, position) values (''forged'', 99)'),
    'A adds an artwork type';
  assert security_test.denied('select * from private.record_counters'), 'A reads the record counters';
  assert security_test.denied('update public.review_cards set owner_id = gen_random_uuid()'),
    'A changes the owner of a review card';
  assert security_test.denied('update public.review_cards set created_at = now()'),
    'A changes when a review card was created';
  assert security_test.denied('update public.review_log set rating = 3'), 'A rewrites the review log';
  assert security_test.denied('delete from public.review_log'), 'A deletes from the review log';
  assert security_test.denied(format(
    'select public.record_review(%L, ''{"due": "2026-10-17T00:00:00Z", "stability": 1, "difficulty": 1, "state": 2, "reps": 1, "lapses": 0, "scheduled_days": 1, "learning_steps": 0}'', ''{"mode": "flashcard", "rating": 4}'')',
    a_artwork)),
    'A records a rating out of range';
  assert security_test.denied(format(
    'select public.record_review(%L, ''{"due": "2026-10-17T00:00:00Z", "stability": 1, "difficulty": 1, "state": 2, "reps": 1, "lapses": 0, "scheduled_days": 1, "learning_steps": 0}'', ''{"mode": "quiz_image", "rating": 1}'')',
    a_artwork)),
    'A records a quiz answer without saying whether it was right';
  perform public.record_review(a_artwork,
    '{"due": "2026-10-20T00:00:00Z", "stability": 4, "difficulty": 5, "state": 2, "reps": 2, "lapses": 0, "scheduled_days": 4, "learning_steps": 0, "last_review": "2026-10-16T10:00:00Z"}',
    '{"mode": "flashcard", "rating": 3, "answer_ms": 3000}');
  assert (select count(*) from public.review_cards) = 1, 'a second review adds a card instead of updating it';
  assert (select reps from public.review_cards) = 2, 'record_review does not update the card';
  assert (select count(*) from public.review_log) = 2, 'record_review does not log every answer';
  assert (select with_image from public.review_counts('2026-10-16T00:00:00Z')) = 1,
    'review_counts does not count an artwork with a main image';
  assert (select count(*) from storage.objects) = 1, 'A does not see their own image object';

  reset role;
  set local role anon;

  assert security_test.denied('select * from public.artworks'), 'anon reads artworks';
  assert security_test.denied('select * from public.artwork_pins'), 'anon reads artwork pins';
  assert security_test.denied('select * from public.eras'), 'anon reads eras';
  assert security_test.denied('select * from public.era_details'), 'anon reads era details';
  assert security_test.denied('select * from public.author_details'), 'anon reads author details';
  assert security_test.denied('select * from public.catalogue_museums'), 'anon reads the museum catalogue';
  assert security_test.denied('select * from public.announcements'), 'anon reads the announcements';
  assert security_test.denied('select * from public.admins'), 'anon reads the admins';
  assert security_test.denied('select * from public.exhibit_texts'), 'anon reads the exhibit texts';
  assert security_test.denied('select * from public.exhibit_curiosities'), 'anon reads the exhibit curiosities';
  assert security_test.denied('select public.is_admin()'), 'anon executes is_admin';
  assert security_test.denied('select public.publish_exhibit(''collection'')'), 'anon executes publish_exhibit';
  assert security_test.denied('select public.discard_exhibit_draft(''collection'')'),
    'anon executes discard_exhibit_draft';
  assert security_test.denied('select public.save_exhibit_draft(''collection'', ''Forged'', ''Forged'', ''[]'')'),
    'anon executes save_exhibit_draft';
  assert security_test.denied('select * from public.glossary_entries'), 'anon reads glossary entries';
  assert security_test.denied('select * from public.profiles'), 'anon reads profiles';
  assert (select count(*) from storage.objects) = 0, 'anon reads image objects';
  assert security_test.denied('select public.value_usage()'), 'anon executes value_usage';
  assert security_test.denied('select public.card_index()'), 'anon executes card_index';
  assert security_test.denied('select public.used_category_values()'), 'anon executes used_category_values';
  assert security_test.denied('select public.duplicate_candidates(''x'')'), 'anon executes duplicate_candidates';
  assert security_test.denied('select * from public.artwork_fields'), 'anon reads artwork fields';
  assert security_test.denied('select * from public.artwork_field_entries'), 'anon reads field entries';
  assert security_test.denied('select public.artwork_field_usage()'), 'anon executes artwork_field_usage';
  assert security_test.denied(format('select public.artwork_field_type_impact(%L, ''{}'')', gen_random_uuid())),
    'anon executes artwork_field_type_impact';
  assert security_test.denied(format('select public.mastered_artworks(array[%L]::uuid[])', gen_random_uuid())),
    'anon executes mastered_artworks';
  assert security_test.denied(format('select public.move_artwork_field(%L, 1)', gen_random_uuid())),
    'anon executes move_artwork_field';
  assert security_test.denied('select public.storage_usage()'), 'anon executes storage_usage';
  assert security_test.denied('select public.atelier_empty()'), 'anon executes atelier_empty';
  assert security_test.denied('select public.collection_statistics()'), 'anon executes collection_statistics';
  assert security_test.denied('select public.delete_account()'), 'anon executes delete_account';
  assert security_test.denied('select public.storage_has_room(1)'), 'anon executes storage_has_room';
  assert security_test.denied(format('select public.value_page_content(%L)', gen_random_uuid())),
    'anon executes value_page_content';
  assert security_test.denied('select public.save_artwork(''{}'', ''{}'')'), 'anon executes save_artwork';
  assert security_test.denied('select * from public.review_cards'), 'anon reads review cards';
  assert security_test.denied('select public.review_counts(now())'), 'anon executes review_counts';
  assert security_test.denied('select public.confused_pairs()'), 'anon executes confused_pairs';
  assert security_test.denied('select public.extra_round(now())'), 'anon executes extra_round';
  assert security_test.denied(format('select public.record_pair_answer(%L, ''author'', ''a'', ''b'', true)',
    gen_random_uuid())), 'anon executes record_pair_answer';
  assert security_test.denied('select public.review_session(now())'), 'anon executes review_session';
  assert security_test.denied('select public.review_round(now())'), 'anon executes review_round';
  assert security_test.denied('select public.review_plan(now())'), 'anon executes review_plan';
  assert security_test.denied('select public.note_gap_artwork()'), 'anon executes note_gap_artwork';
  assert security_test.denied('select public.review_streak(now(), ''UTC'')'), 'anon executes review_streak';
  assert security_test.denied('select public.learner_points()'), 'anon executes learner_points';
  assert security_test.denied('select public.unlock_exhibits(''UTC'')'), 'anon executes unlock_exhibits';
  assert security_test.denied('select public.record_free_answers(now(), 1)'), 'anon executes record_free_answers';
  assert security_test.denied('select public.record_night_light(''UTC'')'), 'anon executes record_night_light';
  assert security_test.denied('select public.record_long_look()'), 'anon executes record_long_look';
  assert security_test.denied('select public.record_giotto_fly()'), 'anon executes record_giotto_fly';
  assert security_test.denied('select public.record_legal_read()'), 'anon executes record_legal_read';
  assert security_test.denied(format('select public.set_place_point(%L, 0, 0)', gen_random_uuid())),
    'anon executes set_place_point';
  assert security_test.denied('select public.ensure_city_place(''Paryż'')'), 'anon executes ensure_city_place';
  assert security_test.denied('select public.record_right_answer(now())'), 'anon executes record_right_answer';
  assert security_test.denied('select public.save_era_details(''antiquity'', ''{}'')'),
    'anon executes save_era_details';
  assert (select public.keep_alive()) is not null, 'anon cannot execute keep_alive';

  reset role;
end;
$$;

rollback;
