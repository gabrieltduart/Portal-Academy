-- Public decorative login backgrounds. Uses existing trusted global-brand authorization.
-- No existing accounts, schools or private student records are modified.
create table if not exists public.portal_appearance_settings (
 id text primary key default 'main' check (id = 'main'),
 logo_path text check (logo_path is null or logo_path ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.(png|jpg|webp)$'),
 opacity_percent integer not null default 8 check (opacity_percent between 4 and 18),
 size_percent integer not null default 65 check (size_percent between 30 and 85),
 revision bigint not null default 0 check (revision >= 0),
 updated_at timestamptz not null default now()
);
alter table public.portal_appearance_settings enable row level security;
comment on table public.portal_appearance_settings is 'Public decorative login background only. No private student data. Global brand managers publish through RPC; school roles alone do not authorize changes.';
revoke all on public.portal_appearance_settings from anon, authenticated;
grant select on public.portal_appearance_settings to anon, authenticated;
-- Separate public read policies. No client write policies or direct write grants.
do $$ begin
 if not exists(select 1 from pg_policies where schemaname='public' and tablename='portal_appearance_settings' and policyname='anon_select_public_appearance') then
  create policy "anon_select_public_appearance" on public.portal_appearance_settings for select to anon using (true);
 end if;
 if not exists(select 1 from pg_policies where schemaname='public' and tablename='portal_appearance_settings' and policyname='authenticated_select_public_appearance') then
  create policy "authenticated_select_public_appearance" on public.portal_appearance_settings for select to authenticated using (true);
 end if;
end $$;
insert into public.portal_appearance_settings (id) values ('main') on conflict (id) do nothing;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('portal-background-logos', 'portal-background-logos', true, 2097152, array['image/png','image/jpeg','image/webp']) on conflict (id) do nothing;
-- This bucket intentionally exposes public logos only. User confirms publication rights in the UI and RPC.
do $$ begin
 if not exists(select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='anon_select_public_portal_logos') then
  create policy "anon_select_public_portal_logos" on storage.objects for select to anon using (bucket_id = 'portal-background-logos');
 end if;
 if not exists(select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='authenticated_select_public_portal_logos') then
  create policy "authenticated_select_public_portal_logos" on storage.objects for select to authenticated using (bucket_id = 'portal-background-logos');
 end if;
 -- Global brand managers may insert into their own UUID prefix; replacing and deleting files from the client remain denied.
 if not exists(select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='authenticated_insert_managed_portal_logos') then
  create policy "authenticated_insert_managed_portal_logos" on storage.objects for insert to authenticated with check (bucket_id = 'portal-background-logos' and public.can_manage_portal_brand() and name ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.(png|jpg|webp)$' and (storage.foldername(name))[1] = auth.uid()::text);
 end if;
end $$;
create or replace function public.save_portal_appearance(p_logo_path text, p_opacity_percent integer, p_size_percent integer, p_expected_revision bigint, p_public_consent boolean)
returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
declare v_current public.portal_appearance_settings; v_result public.portal_appearance_settings;
begin
 if not public.can_manage_portal_brand() then raise exception 'Somente gestores globais autorizados podem personalizar o fundo público.' using errcode = '42501'; end if;
 if p_opacity_percent is null or p_opacity_percent not between 4 and 18 or p_size_percent is null or p_size_percent not between 30 and 85 then raise exception 'Use transparência entre 4 e 18%% e tamanho entre 30 e 85%%.' using errcode = '22023'; end if;
 select * into v_current from public.portal_appearance_settings where id = 'main' for update;
 if not found then raise exception 'Configuração indisponível. Solicite suporte ao dono do projeto.' using errcode = '22023'; end if;
 if p_expected_revision is distinct from v_current.revision then raise exception 'O fundo foi alterado em outra sessão. Descarte a prévia para carregar a versão atual.' using errcode = '40001'; end if;
 if p_logo_path is not null then
  if p_public_consent is distinct from true then raise exception 'Confirme que esta logo pode ser publicada.' using errcode = '22023'; end if;
  if p_logo_path !~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.(png|jpg|webp)$' then raise exception 'Caminho de imagem inválido.' using errcode = '22023'; end if;
  if p_logo_path is distinct from v_current.logo_path and split_part(p_logo_path, '/', 1) <> auth.uid()::text then raise exception 'Envie a imagem pela sua própria conta autorizada.' using errcode = '42501'; end if;
  if not exists(select 1 from storage.objects o where o.bucket_id = 'portal-background-logos' and o.name = p_logo_path and o.metadata->>'mimetype' in ('image/png','image/jpeg','image/webp')) then raise exception 'Envie uma imagem PNG, JPG ou WebP válida antes de salvar.' using errcode = '22023'; end if;
 end if;
 update public.portal_appearance_settings set logo_path = p_logo_path, opacity_percent = p_opacity_percent, size_percent = p_size_percent, revision = revision + 1, updated_at = now() where id = 'main' returning * into v_result;
 return to_jsonb(v_result);
end;
$$;
revoke all on function public.save_portal_appearance(text,integer,integer,bigint,boolean) from public, anon;
grant execute on function public.save_portal_appearance(text,integer,integer,bigint,boolean) to authenticated;
notify pgrst, 'reload schema';
