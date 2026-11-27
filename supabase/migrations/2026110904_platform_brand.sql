-- Public display name and Cloud-approved global branding editors.
-- No existing school, academic or account records are modified.
create table public.portal_brand_settings (
 id text primary key default 'main' check (id = 'main'),
 name text not null default 'Portal Academy' check (char_length(btrim(name)) between 2 and 60 and name !~ '[[:cntrl:]]'),
 updated_at timestamptz not null default now()
);
create table public.portal_brand_managers (
 user_id uuid primary key references public.user_profiles(id) on delete cascade,
 active boolean not null default false
);
comment on table public.portal_brand_settings is 'Global public display name. Project owner may edit name in Cloud Data. Contains no personal records.';
comment on table public.portal_brand_managers is 'Only project operators in Cloud may authorize brand editors. School roles and profile selection never grant global write access.';
alter table public.portal_brand_settings enable row level security;
alter table public.portal_brand_managers enable row level security;
revoke all on public.portal_brand_settings, public.portal_brand_managers from anon, authenticated;
grant select on public.portal_brand_settings to anon, authenticated;
grant select on public.portal_brand_managers to authenticated;
-- Each public read policy applies to exactly one role and operation.
create policy anon_select_public_brand on public.portal_brand_settings for select to anon using (true);
create policy authenticated_select_public_brand on public.portal_brand_settings for select to authenticated using (true);
-- Users may read their own trusted grant, but cannot write or self-authorize.
create policy authenticated_select_own_brand_grant on public.portal_brand_managers for select to authenticated using (user_id = auth.uid());
insert into public.portal_brand_settings(id, name) values ('main', 'Portal Academy');
create function public.can_manage_portal_brand() returns boolean language sql stable security definer set search_path = public, pg_temp as $$
 select auth.uid() is not null and exists(select 1 from public.portal_brand_managers where user_id = auth.uid() and active);
$$;
create function public.save_portal_brand(p_name text) returns text language plpgsql security definer set search_path = public, pg_temp as $$
declare v_name text;
begin
 if not public.can_manage_portal_brand() then raise exception 'Sua conta não está autorizada a alterar a marca global. O dono do projeto pode autorizar o acesso no Cloud.'; end if;
 if p_name is null or p_name ~ '[[:cntrl:]]' then raise exception 'Informe um nome sem quebras de linha ou caracteres de controle.'; end if;
 v_name := btrim(regexp_replace(p_name, '[[:space:]]+', ' ', 'g'));
 if char_length(v_name) not between 2 and 60 then raise exception 'O nome deve ter entre 2 e 60 caracteres.'; end if;
 update public.portal_brand_settings set name = v_name, updated_at = now() where id = 'main';
 if not found then raise exception 'Configuração da marca indisponível. Confira a tabela no Cloud.'; end if;
 return v_name;
end;
$$;
revoke all on function public.can_manage_portal_brand(), public.save_portal_brand(text) from public, anon;
grant execute on function public.can_manage_portal_brand(), public.save_portal_brand(text) to authenticated;
