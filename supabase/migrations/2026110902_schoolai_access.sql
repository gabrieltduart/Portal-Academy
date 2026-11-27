-- EscolaAI authorization; one operation and one role per RLS policy
create or replace function public.schoolai_has_role(p_school_id uuid,p_roles text[]) returns boolean language sql stable security definer set search_path=public,pg_temp as $$ select auth.uid() is not null and exists(select 1 from public.schoolai_memberships where school_id=p_school_id and user_id=auth.uid() and role=any(p_roles)); $$;
create or replace function public.schoolai_can_class(p_class_id uuid,p_write boolean default false) returns boolean language sql stable security definer set search_path=public,pg_temp as $$ select exists(select 1 from public.schoolai_classes c where c.id=p_class_id and (public.schoolai_has_role(c.school_id,array['admin']) or (c.teacher_id=auth.uid() and public.schoolai_has_role(c.school_id,array['teacher'])) or (not p_write and public.schoolai_has_role(c.school_id,array['family']) and exists(select 1 from public.schoolai_students s where s.class_id=c.id and s.guardian_user_id=auth.uid())))); $$;
create or replace function public.schoolai_can_student(p_student_id uuid) returns boolean language sql stable security definer set search_path=public,pg_temp as $$ select exists(select 1 from public.schoolai_students s where s.id=p_student_id and (public.schoolai_can_class(s.class_id,true) or (s.guardian_user_id=auth.uid() and public.schoolai_has_role(s.school_id,array['family'])))); $$;
revoke all on function public.schoolai_has_role(uuid,text[]),public.schoolai_can_class(uuid,boolean),public.schoolai_can_student(uuid) from public,anon;
grant execute on function public.schoolai_has_role(uuid,text[]),public.schoolai_can_class(uuid,boolean),public.schoolai_can_student(uuid) to authenticated;
-- policy definitions are idempotent and do not replace any existing authorization
-- anonymous and delete actions intentionally have neither grants nor policies
do $$ declare p record; begin
 for p in select * from (values
 ('schoolai_schools','authenticated_select_linked_schools','select','public.schoolai_has_role(id,array[''admin'',''teacher'',''family''])'),
 ('schoolai_memberships','authenticated_select_authorized_members','select','user_id=auth.uid() or public.schoolai_has_role(school_id,array[''admin''])'),
 ('schoolai_classes','authenticated_select_authorized_classes','select','public.schoolai_can_class(id)'),
 ('schoolai_students','authenticated_select_authorized_students','select','public.schoolai_can_student(id)'),
 ('schoolai_grades','authenticated_select_authorized_grades','select','public.schoolai_can_student(student_id)'),
 ('schoolai_attendance','authenticated_select_authorized_attendance','select','public.schoolai_can_student(student_id)'),
 ('schoolai_tasks','authenticated_select_authorized_tasks','select','public.schoolai_can_class(class_id)'),
 ('schoolai_submissions','authenticated_select_authorized_submissions','select','public.schoolai_can_student(student_id)'),
 ('schoolai_notices','authenticated_select_school_notices','select','public.schoolai_has_role(school_id,array[''admin'',''teacher'',''family''])'),
 ('schoolai_finance','authenticated_select_admin_finance','select','public.schoolai_has_role(school_id,array[''admin''])'),
 ('schoolai_classes','authenticated_insert_admin_classes','insert','public.schoolai_has_role(school_id,array[''admin''])'),
 ('schoolai_classes','authenticated_update_admin_classes','update','public.schoolai_has_role(school_id,array[''admin''])'),
 ('schoolai_students','authenticated_insert_admin_students','insert','public.schoolai_has_role(school_id,array[''admin''])'),
 ('schoolai_students','authenticated_update_admin_students','update','public.schoolai_has_role(school_id,array[''admin''])'),
 ('schoolai_grades','authenticated_insert_assigned_grades','insert','public.schoolai_can_class(class_id,true)'),
 ('schoolai_grades','authenticated_update_assigned_grades','update','public.schoolai_can_class(class_id,true)'),
 ('schoolai_attendance','authenticated_insert_assigned_attendance','insert','public.schoolai_can_class(class_id,true)'),
 ('schoolai_attendance','authenticated_update_assigned_attendance','update','public.schoolai_can_class(class_id,true)'),
 ('schoolai_tasks','authenticated_insert_assigned_tasks','insert','public.schoolai_can_class(class_id,true)'),
 ('schoolai_tasks','authenticated_update_assigned_tasks','update','public.schoolai_can_class(class_id,true)'),
 ('schoolai_submissions','authenticated_insert_family_submissions','insert','public.schoolai_has_role(school_id,array[''family'']) and exists(select 1 from public.schoolai_students s where s.id=schoolai_submissions.student_id and s.guardian_user_id=auth.uid())'),
 ('schoolai_submissions','authenticated_update_family_submissions','update','public.schoolai_has_role(school_id,array[''family'']) and exists(select 1 from public.schoolai_students s where s.id=schoolai_submissions.student_id and s.guardian_user_id=auth.uid())'),
 ('schoolai_notices','authenticated_insert_admin_notices','insert','public.schoolai_has_role(school_id,array[''admin''])'),
 ('schoolai_notices','authenticated_update_admin_notices','update','public.schoolai_has_role(school_id,array[''admin''])'),
 ('schoolai_finance','authenticated_insert_admin_finance','insert','public.schoolai_has_role(school_id,array[''admin''])'),
 ('schoolai_finance','authenticated_update_admin_finance','update','public.schoolai_has_role(school_id,array[''admin''])')
 ) as policies(table_name,policy_name,operation,expression) loop
  if not exists(select 1 from pg_policies where schemaname='public' and tablename=p.table_name and policyname=p.policy_name) then
   if p.operation='insert' then execute format('create policy %I on public.%I for insert to authenticated with check(%s)',p.policy_name,p.table_name,p.expression);
   elsif p.operation='update' then execute format('create policy %I on public.%I for update to authenticated using(%s) with check(%s)',p.policy_name,p.table_name,p.expression,p.expression);
   else execute format('create policy %I on public.%I for select to authenticated using(%s)',p.policy_name,p.table_name,p.expression); end if;
  end if;
 end loop;
end; $$;
