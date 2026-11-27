-- EscolaAI validated links and school enrollment; no changes to existing records
create or replace function public.schoolai_validate_links() returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if tg_op='UPDATE' then if new.school_id<>old.school_id then raise exception 'Não é permitido transferir registros entre escolas.'; end if; end if;
 if tg_table_name='schoolai_classes' then
  if new.teacher_id is not null and not exists(select 1 from public.schoolai_memberships m where m.school_id=new.school_id and m.user_id=new.teacher_id and m.role='teacher') then raise exception 'Vincule primeiro a conta do professor à escola.'; end if;
 elsif tg_table_name='schoolai_students' then
  if new.guardian_user_id is not null and not exists(select 1 from public.schoolai_memberships m where m.school_id=new.school_id and m.user_id=new.guardian_user_id and m.role='family') then raise exception 'Vincule primeiro a conta da família à escola.'; end if;
 end if; return new;
end; $$;
revoke all on function public.schoolai_validate_links() from public,anon,authenticated;
do $$ declare v_table text; begin
 foreach v_table in array array['schoolai_classes','schoolai_students','schoolai_grades','schoolai_attendance','schoolai_tasks','schoolai_submissions','schoolai_notices','schoolai_finance'] loop
  if not exists(select 1 from pg_trigger t join pg_class c on c.oid=t.tgrelid where c.relname=v_table and t.tgfoid='public.schoolai_validate_links()'::regprocedure and not t.tgisinternal) then
   execute format('create trigger %I before insert or update on public.%I for each row execute function public.schoolai_validate_links()',v_table||'_validate_scope',v_table);
  end if;
 end loop;
end; $$;
create or replace function public.create_schoolai_school(p_name text) returns uuid language plpgsql security definer set search_path=public,pg_temp as $$
declare v_id uuid; v_name text;
begin
 if auth.uid() is null then raise exception 'Entre para criar sua escola.'; end if;
 if p_name is null or length(btrim(p_name)) not between 2 and 120 then raise exception 'Informe um nome de escola de 2 a 120 caracteres.'; end if;
 perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text,12));
 if (select count(*) from public.schoolai_schools where user_id=auth.uid())>=3 then raise exception 'Esta conta já possui três escolas. Contate o suporte para ampliar.'; end if;
 select coalesce(nullif(username,''),'Administrador') into v_name from public.user_profiles where id=auth.uid();
 if v_name is null then raise exception 'Perfil ainda não disponível. Entre novamente.'; end if;
 insert into public.schoolai_schools(user_id,name) values(auth.uid(),btrim(p_name)) returning id into v_id;
 insert into public.schoolai_memberships(school_id,user_id,role,display_name) values(v_id,auth.uid(),'admin',left(v_name,120));
 return v_id;
end; $$;
create or replace function public.add_schoolai_member(p_school_id uuid,p_email text,p_role text,p_name text) returns uuid language plpgsql security definer set search_path=public,pg_temp as $$
declare v_user uuid; v_id uuid;
begin
 if not public.schoolai_has_role(p_school_id,array['admin']) then raise exception 'Somente a administração da escola pode vincular contas.'; end if;
 if p_role is null or p_role not in ('teacher','family') or p_name is null or length(btrim(p_name)) not between 2 and 120 then raise exception 'Informe nome e perfil válido.'; end if;
 select id into v_user from public.user_profiles where lower(email)=lower(btrim(p_email));
 if v_user is null then raise exception 'A pessoa precisa criar e verificar sua conta com esse e-mail antes do vínculo.'; end if;
 if exists(select 1 from public.schoolai_memberships where school_id=p_school_id and user_id=v_user) then raise exception 'Esta conta já está vinculada à escola. Não alteramos o perfil automaticamente.'; end if;
 insert into public.schoolai_memberships(school_id,user_id,role,display_name) values(p_school_id,v_user,p_role,btrim(p_name)) returning id into v_id;
 return v_id;
end; $$;
revoke all on function public.create_schoolai_school(text),public.add_schoolai_member(uuid,text,text,text) from public,anon;
grant execute on function public.create_schoolai_school(text),public.add_schoolai_member(uuid,text,text,text) to authenticated;
