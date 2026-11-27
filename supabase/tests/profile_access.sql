-- Read-only security assertions. Must run without an authenticated request identity.
-- No accounts, memberships, enrollments, clinical records or demo rows are created or changed.
do $$ begin
 if auth.uid() is not null then raise exception 'Run these checks without a request identity.'; end if;
 if not (select relrowsecurity from pg_class where oid='public.schoolai_student_accounts'::regclass) then raise exception 'Student account RLS must be enabled.'; end if;
 if has_table_privilege('anon','public.schoolai_student_accounts','select,insert,update,delete') then raise exception 'Anonymous student account privileges must be denied.'; end if;
 if has_table_privilege('authenticated','public.schoolai_student_accounts','insert,update,delete') then raise exception 'Direct student authorization writes must be denied.'; end if;
 if has_function_privilege('anon','public.link_schoolai_student_account(uuid,uuid,text)','execute') then raise exception 'Anonymous linking must be denied.'; end if;
 if not has_function_privilege('authenticated','public.link_schoolai_student_account(uuid,uuid,text)','execute') then raise exception 'Authenticated RPC execution must be available.'; end if;
 if not exists(select 1 from pg_proc where oid='public.link_schoolai_student_account(uuid,uuid,text)'::regprocedure and prosecdef and proconfig @> array['search_path=public, pg_temp']) then raise exception 'Unsafe student linking search path.'; end if;
 if position('email_confirmed_at is not null' in pg_get_functiondef('public.link_schoolai_student_account(uuid,uuid,text)'::regprocedure))=0 then raise exception 'A verified email is required.'; end if;
 if position('pg_advisory_xact_lock' in pg_get_functiondef('public.link_schoolai_student_account(uuid,uuid,text)'::regprocedure))=0 or position('pg_advisory_xact_lock' in pg_get_functiondef('public.add_schoolai_member(uuid,text,text,text)'::regprocedure))=0 then raise exception 'Conflicting requests must serialize.'; end if;
 if position('a.student_id=s.id' in pg_get_functiondef('public.schoolai_can_student(uuid)'::regprocedure))=0 then raise exception 'Student reads must require the exact enrollment.'; end if;
 if position('not p_write and exists' in pg_get_functiondef('public.schoolai_can_class(uuid,boolean)'::regprocedure))=0 then raise exception 'Student class access must be read-only.'; end if;
 if not exists(select 1 from pg_constraint where conrelid='public.schoolai_student_accounts'::regclass and confrelid='public.user_profiles'::regclass) then raise exception 'Student identities must reference public profiles.'; end if;
 if not exists(select 1 from pg_policies where schemaname='public' and tablename='schoolai_finance' and policyname='authenticated_select_admin_finance' and qual like '%admin%') then raise exception 'Administrative finance must remain private.'; end if;
 begin
  perform public.link_schoolai_student_account('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001','student@example.com');
  raise exception 'Anonymous linking unexpectedly succeeded.';
 exception when insufficient_privilege then null;
 end;
 if public.schoolai_can_student('00000000-0000-0000-0000-000000000001') or public.schoolai_can_class('00000000-0000-0000-0000-000000000001',true) then raise exception 'Anonymous academic access must be denied.'; end if;
end $$;
select 'profile_access_security_checks_passed' as result;
