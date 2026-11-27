-- School-scoped administrator rename. Existing user records are not changed by this migration.
-- No direct table write grants or global-brand authorizations are introduced.
create or replace function public.rename_schoolai_school(p_school_id uuid, p_name text, p_expected_name text)
returns text language plpgsql security definer set search_path = public, pg_temp as $$
declare v_name text; v_previous text;
begin
 if auth.uid() is null or not public.schoolai_has_role(p_school_id, array['admin']) then
  raise exception 'Somente a administração desta escola pode alterar seu nome.' using errcode = '42501';
 end if;
 if p_name is null or p_name ~ '[[:cntrl:]]' then
  raise exception 'Informe um nome sem quebras de linha ou caracteres de controle.' using errcode = '22023';
 end if;
 v_name := btrim(regexp_replace(p_name, '[[:space:]]+', ' ', 'g'));
 if char_length(v_name) not between 2 and 120 then
  raise exception 'O nome da escola deve ter entre 2 e 120 caracteres.' using errcode = '22023';
 end if;
 select s.name into v_previous from public.schoolai_schools s where s.id = p_school_id for update;
 if not found then raise exception 'Escola indisponível. Atualize seus acessos.' using errcode = '22023'; end if;
 if p_expected_name is distinct from v_previous then
  raise exception 'Outro administrador alterou o nome. Descarte sua edição para carregar o nome atual e tente novamente.' using errcode = '40001';
 end if;
 if v_name = v_previous then return v_previous; end if;
 update public.schoolai_schools set name = v_name where id = p_school_id;
 return v_name;
end;
$$;
revoke all on function public.rename_schoolai_school(uuid,text,text) from public, anon;
grant execute on function public.rename_schoolai_school(uuid,text,text) to authenticated;
comment on function public.rename_schoolai_school(uuid,text,text) is 'School-scoped administrator rename with optimistic concurrency. Does not change the public platform brand or clinical support directory.';
notify pgrst, 'reload schema';
