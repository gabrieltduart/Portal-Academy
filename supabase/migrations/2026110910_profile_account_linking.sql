-- School-scoped verified identity linking. No existing accounts or memberships are changed.
-- Reading auth confirmation is server-only; every association references public.user_profiles.
create or replace function public.link_schoolai_student_account(p_school_id uuid,p_student_id uuid,p_email text) returns uuid language plpgsql security definer set search_path=public,pg_temp as $$
declare v_user uuid; v_existing uuid;
begin
 if auth.uid() is null or not public.schoolai_has_role(p_school_id,array['admin']) then raise exception 'Somente a administração desta escola pode vincular a conta de um aluno.' using errcode='42501'; end if;
 if p_email is null or char_length(btrim(p_email)) not between 3 and 254 then raise exception 'Informe o e-mail verificado do aluno.' using errcode='22023'; end if;
 perform 1 from public.schoolai_students where id=p_student_id and school_id=p_school_id for update;
 if not found then raise exception 'Selecione um aluno desta escola.' using errcode='22023'; end if;
 select p.id into v_user from public.user_profiles p where lower(p.email)=lower(btrim(p_email)) and exists(select 1 from auth.users u where u.id=p.id and u.email_confirmed_at is not null);
 if v_user is null then raise exception 'O aluno precisa criar e verificar uma conta própria antes do vínculo.' using errcode='22023'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_school_id::text||':'||v_user::text,57));
 if exists(select 1 from public.schoolai_memberships where school_id=p_school_id and user_id=v_user) then raise exception 'Essa conta já possui outro perfil nesta escola. Use uma conta própria para o aluno; o perfil existente não será alterado.' using errcode='22023'; end if;
 select user_id into v_existing from public.schoolai_student_accounts where student_id=p_student_id;
 if v_existing=v_user then return p_student_id; end if;
 if v_existing is not null or exists(select 1 from public.schoolai_student_accounts where school_id=p_school_id and user_id=v_user) then raise exception 'Já existe um vínculo de aluno. A conta não será substituída automaticamente.' using errcode='22023'; end if;
 insert into public.schoolai_student_accounts(student_id,school_id,user_id) values(p_student_id,p_school_id,v_user);
 return p_student_id;
end;
$$;
create or replace function public.add_schoolai_member(p_school_id uuid,p_email text,p_role text,p_name text) returns uuid language plpgsql security definer set search_path=public,pg_temp as $$
declare v_user uuid; v_id uuid;
begin
 if auth.uid() is null or not public.schoolai_has_role(p_school_id,array['admin']) then raise exception 'Somente a administração da escola pode vincular contas.' using errcode='42501'; end if;
 if p_role is null or p_role not in ('teacher','family') or p_name is null or length(btrim(p_name)) not between 2 and 120 then raise exception 'Informe nome e perfil válido.' using errcode='22023'; end if;
 select p.id into v_user from public.user_profiles p where lower(p.email)=lower(btrim(p_email)) and exists(select 1 from auth.users u where u.id=p.id and u.email_confirmed_at is not null);
 if v_user is null then raise exception 'A pessoa precisa criar e verificar sua conta com esse e-mail antes do vínculo.' using errcode='22023'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_school_id::text||':'||v_user::text,57));
 if exists(select 1 from public.schoolai_student_accounts where school_id=p_school_id and user_id=v_user) then raise exception 'Essa conta já é de um aluno nesta escola. Use outra conta para professor ou responsável.' using errcode='22023'; end if;
 if exists(select 1 from public.schoolai_memberships where school_id=p_school_id and user_id=v_user) then raise exception 'Esta conta já está vinculada à escola. Não alteramos o perfil automaticamente.' using errcode='22023'; end if;
 insert into public.schoolai_memberships(school_id,user_id,role,display_name) values(p_school_id,v_user,p_role,btrim(p_name)) returning id into v_id;
 return v_id;
end;
$$;
revoke all on function public.link_schoolai_student_account(uuid,uuid,text),public.add_schoolai_member(uuid,text,text,text) from public,anon;
grant execute on function public.link_schoolai_student_account(uuid,uuid,text),public.add_schoolai_member(uuid,text,text,text) to authenticated;
notify pgrst, 'reload schema';
