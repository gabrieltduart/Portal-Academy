-- Separate student authorization without changing existing guardian memberships or user data.
create table if not exists public.schoolai_student_accounts (
 student_id uuid primary key,
 school_id uuid not null references public.schoolai_schools(id) on delete cascade,
 user_id uuid not null references public.user_profiles(id) on delete cascade,
 created_at timestamptz not null default now(),
 foreign key (student_id,school_id) references public.schoolai_students(id,school_id) on delete cascade,
 unique (school_id,user_id)
);
alter table public.schoolai_student_accounts enable row level security;
revoke all on public.schoolai_student_accounts from anon, authenticated;
grant select on public.schoolai_student_accounts to authenticated;
comment on table public.schoolai_student_accounts is 'Trusted administrator-created individual student access. Separate from guardian memberships. No client writes or self-authorization.';
create or replace function public.schoolai_is_student(p_school_id uuid) returns boolean language sql stable security definer set search_path=public,pg_temp as $$
 select auth.uid() is not null and exists(select 1 from public.schoolai_student_accounts a where a.school_id=p_school_id and a.user_id=auth.uid());
$$;
create or replace function public.schoolai_can_class(p_class_id uuid,p_write boolean default false) returns boolean language sql stable security definer set search_path=public,pg_temp as $$
 select auth.uid() is not null and exists(select 1 from public.schoolai_classes c where c.id=p_class_id and (
 public.schoolai_has_role(c.school_id,array['admin']) or (c.teacher_id=auth.uid() and public.schoolai_has_role(c.school_id,array['teacher'])) or
 (not p_write and public.schoolai_has_role(c.school_id,array['family']) and exists(select 1 from public.schoolai_students s where s.class_id=c.id and s.guardian_user_id=auth.uid())) or
 (not p_write and exists(select 1 from public.schoolai_student_accounts a join public.schoolai_students s on s.id=a.student_id and s.school_id=a.school_id where s.class_id=c.id and a.user_id=auth.uid()))));
$$;
create or replace function public.schoolai_can_student(p_student_id uuid) returns boolean language sql stable security definer set search_path=public,pg_temp as $$
 select auth.uid() is not null and exists(select 1 from public.schoolai_students s where s.id=p_student_id and (
 public.schoolai_can_class(s.class_id,true) or (s.guardian_user_id=auth.uid() and public.schoolai_has_role(s.school_id,array['family'])) or
 exists(select 1 from public.schoolai_student_accounts a where a.student_id=s.id and a.school_id=s.school_id and a.user_id=auth.uid())));
$$;
revoke all on function public.schoolai_is_student(uuid),public.schoolai_can_class(uuid,boolean),public.schoolai_can_student(uuid) from public,anon;
grant execute on function public.schoolai_is_student(uuid),public.schoolai_can_class(uuid,boolean),public.schoolai_can_student(uuid) to authenticated;
-- Additive, idempotent policies. One role and operation per policy. Existing staff/guardian policies remain intact.
-- Anonymous access and account-link insert/update/delete intentionally receive no policies or grants.
do $$ declare p record; begin
 for p in select * from (values
 ('schoolai_student_accounts','authenticated_select_own_student_account','select','user_id=auth.uid()'),
 ('schoolai_student_accounts','authenticated_select_admin_student_accounts','select','public.schoolai_has_role(school_id,array[''admin''])'),
 ('schoolai_schools','authenticated_select_student_school','select','public.schoolai_is_student(id)'),
 ('schoolai_notices','authenticated_select_student_notices','select','public.schoolai_is_student(school_id)'),
 ('schoolai_submissions','authenticated_insert_own_student_submission','insert','exists(select 1 from public.schoolai_student_accounts a where a.user_id=auth.uid() and a.student_id=schoolai_submissions.student_id and a.school_id=schoolai_submissions.school_id)'),
 ('schoolai_submissions','authenticated_update_own_student_submission','update','exists(select 1 from public.schoolai_student_accounts a where a.user_id=auth.uid() and a.student_id=schoolai_submissions.student_id and a.school_id=schoolai_submissions.school_id)')
 ) as policies(table_name,policy_name,operation,expression) loop
  if not exists(select 1 from pg_policies where schemaname='public' and tablename=p.table_name and policyname=p.policy_name) then
   if p.operation='insert' then execute format('create policy %I on public.%I for insert to authenticated with check(%s)',p.policy_name,p.table_name,p.expression);
   elsif p.operation='update' then execute format('create policy %I on public.%I for update to authenticated using(%s) with check(%s)',p.policy_name,p.table_name,p.expression,p.expression);
   else execute format('create policy %I on public.%I for select to authenticated using(%s)',p.policy_name,p.table_name,p.expression); end if;
  end if;
 end loop;
end $$;
notify pgrst, 'reload schema';
