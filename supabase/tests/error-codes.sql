do $$
declare
  offending text;
begin
  select string_agg(format('%I.%I', namespace.nspname, function.proname), ', ')
    into offending
    from pg_proc as function
    join pg_namespace as namespace on namespace.oid = function.pronamespace
    where namespace.nspname in ('public', 'private')
      and function.prosrc ~* '(serialization_failure|deadlock_detected|''40001''|''40P01'')';
  assert offending is null,
    format('a function raises a code PostgREST retries without end: %s', offending);
end;
$$;
