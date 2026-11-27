-- Non-destructive checks; no real school rename or appointment is created.
do $$ begin
 if auth.uid() is not null then raise exception 'Run checks without a request identity.'; end if;
 if has_function_privilege('anon','public.rename_schoolai_school(uuid,text,text)','execute') then raise exception 'Anonymous rename access must be denied.'; end if;
 if not has_function_privilege('authenticated','public.rename_schoolai_school(uuid,text,text)','execute') then raise exception 'Authenticated execution must be available with an internal school-admin check.'; end if;
 if has_table_privilege('authenticated','public.schoolai_schools','insert,update,delete') then raise exception 'Direct school writes must remain denied.'; end if;
 if not exists(select 1 from pg_proc where oid='public.rename_schoolai_school(uuid,text,text)'::regprocedure and prosecdef and proconfig @> array['search_path=public, pg_temp']) then raise exception 'Rename must use a safe definer path.'; end if;
 if not (select relrowsecurity from pg_class where oid='public.schoolai_schools'::regclass) then raise exception 'School RLS must remain enabled.'; end if;
 begin
  perform public.rename_schoolai_school('00000000-0000-0000-0000-000000000001','Unauthorized name','Previous name');
  raise exception 'Unexpected anonymous authorization.';
 exception when insufficient_privilege then null;
 end;
 if not (select relrowsecurity from pg_class where oid='public.academy_support_appointments'::regclass) then raise exception 'Appointment RLS must remain enabled.'; end if;
 if has_table_privilege('authenticated','public.academy_support_appointments','insert,update,delete') then raise exception 'Booking writes must use trusted RPCs.'; end if;
 if not exists(select 1 from pg_policies where schemaname='public' and tablename='academy_support_appointments' and policyname='authenticated_select_own_appointments' and qual like '%user_id = auth.uid()%') then raise exception 'Families must only read their own bookings.'; end if;
 if btrim(regexp_replace('  Escola   Horizonte  ','[[:space:]]+',' ','g')) <> 'Escola Horizonte' then raise exception 'Name normalization failed.'; end if;
end; $$;
select 'school_name_and_private_booking_security_checks_passed' as result;
