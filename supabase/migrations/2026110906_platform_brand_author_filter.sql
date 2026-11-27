-- Add server-side author-name filtering to private brand history with stable cursor pagination.
-- Existing audit records, RLS policies and global manager grants remain unchanged.
create or replace function public.get_portal_brand_history(p_before_id bigint, p_limit integer, p_author_name text)
 returns table (id bigint, user_id uuid, author_name text, source text, previous_name text, new_name text, created_at timestamptz)
 language plpgsql stable security definer set search_path = public, pg_temp as $$
declare v_author text;
begin
 -- Revalidate the global manager grant on every search and every page before querying records.
 if not public.can_manage_portal_brand() then
  raise exception 'Sua conta não está autorizada a consultar o histórico da marca.' using errcode = '42501';
 end if;
 if p_limit is null or p_limit not between 1 and 50 or (p_before_id is not null and p_before_id <= 0) then
  raise exception 'Informe uma página válida para consultar o histórico.' using errcode = '22023';
 end if;
 if char_length(coalesce(p_author_name, '')) > 160 or coalesce(p_author_name, '') ~ '[[:cntrl:]]' then
  raise exception 'Busque por um nome de autor de até 160 caracteres, sem caracteres de controle.' using errcode = '22023';
 end if;
 v_author := btrim(regexp_replace(coalesce(p_author_name, ''), '[[:space:]]+', ' ', 'g'));
 -- Literal case-insensitive substring search: percent and underscore are not wildcard operators.
 -- Filtering is applied before limit; the cursor always belongs to the filtered result set.
 return query select h.id, h.user_id, h.author_name, h.source, h.previous_name, h.new_name, h.created_at
 from public.portal_brand_history h
 where (p_before_id is null or h.id < p_before_id)
  and (v_author = '' or strpos(lower(h.author_name), lower(v_author)) > 0)
 order by h.id desc limit p_limit;
end;
$$;
revoke all on function public.get_portal_brand_history(bigint, integer, text) from public, anon;
grant execute on function public.get_portal_brand_history(bigint, integer, text) to authenticated;

-- Preserve older callers without a filter and reuse the same authorization and pagination logic.
-- The new three-argument overload intentionally has no defaults, preventing RPC ambiguity.
create or replace function public.get_portal_brand_history(p_before_id bigint default null, p_limit integer default 20)
 returns table (id bigint, user_id uuid, author_name text, source text, previous_name text, new_name text, created_at timestamptz)
 language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
 return query select * from public.get_portal_brand_history(p_before_id, p_limit, null::text);
end;
$$;
revoke all on function public.get_portal_brand_history(bigint, integer) from public, anon;
grant execute on function public.get_portal_brand_history(bigint, integer) to authenticated;
notify pgrst, 'reload schema';
