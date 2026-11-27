-- Private audit trail for portal_brand_settings name changes from this migration onward.
-- Existing branding, school and account records are not modified or backfilled.
create table public.portal_brand_history (
 id bigint generated always as identity primary key,
 user_id uuid references public.user_profiles(id) on delete set null,
 author_name text not null check (char_length(author_name) between 1 and 160),
 source text not null check (source in ('account', 'cloud')),
 previous_name text not null,
 new_name text not null,
 created_at timestamptz not null default clock_timestamp(),
 check (previous_name <> new_name)
);
comment on table public.portal_brand_history is 'Private server-generated name-change audit. Only active global brand managers may read. Client writes are denied. No historical backfill.';
comment on column public.portal_brand_history.user_id is 'Verified actor when available; null for Cloud operations without an application identity or after account deletion. Author snapshot is retained.';
comment on column public.portal_brand_history.author_name is 'Server-captured display-name snapshot. Cloud operations without an identity are explicitly labelled, never attributed to a guessed person.';
alter table public.portal_brand_history enable row level security;
revoke all on public.portal_brand_history from public, anon, authenticated;
revoke all on sequence public.portal_brand_history_id_seq from public, anon, authenticated;
grant select on public.portal_brand_history to authenticated;
-- Exactly one operation and role. No insert, update or delete policy for clients.
create policy authenticated_select_managed_brand_history on public.portal_brand_history
 for select to authenticated using (public.can_manage_portal_brand());

create function public.record_portal_brand_change() returns trigger
 language plpgsql security definer set search_path = public, pg_temp as $$
declare v_user uuid; v_author text; v_source text := 'cloud';
begin
 if new.name is not distinct from old.name then return new; end if;
 select p.id, left(coalesce(nullif(btrim(p.username), ''), 'Conta autenticada'), 160)
 into v_user, v_author from public.user_profiles p where p.id = auth.uid();
 if v_user is not null then v_source := 'account';
 else v_author := 'Operador do Cloud (identidade não fornecida)'; end if;
 insert into public.portal_brand_history(user_id, author_name, source, previous_name, new_name)
 values (v_user, v_author, v_source, old.name, new.name);
 return new;
end;
$$;
revoke all on function public.record_portal_brand_change() from public, anon, authenticated;
-- The trigger and the rename share a transaction: both succeed or both roll back.
-- Cloud edits are also captured; no guessed author and no record for an unchanged name.
create trigger portal_brand_name_history after update of name on public.portal_brand_settings
 for each row when (old.name is distinct from new.name)
 execute function public.record_portal_brand_change();

create function public.get_portal_brand_history(p_before_id bigint default null, p_limit integer default 20)
 returns table (id bigint, user_id uuid, author_name text, source text, previous_name text, new_name text, created_at timestamptz)
 language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
 if not public.can_manage_portal_brand() then
  raise exception 'Sua conta não está autorizada a consultar o histórico da marca.' using errcode = '42501';
 end if;
 if p_limit is null or p_limit not between 1 and 50 or (p_before_id is not null and p_before_id <= 0) then
  raise exception 'Informe uma página válida para consultar o histórico.' using errcode = '22023';
 end if;
 return query select h.id, h.user_id, h.author_name, h.source, h.previous_name, h.new_name, h.created_at
 from public.portal_brand_history h where p_before_id is null or h.id < p_before_id
 order by h.id desc limit p_limit;
end;
$$;
revoke all on function public.get_portal_brand_history(bigint, integer) from public, anon;
grant execute on function public.get_portal_brand_history(bigint, integer) to authenticated;
