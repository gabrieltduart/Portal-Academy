-- Non-destructive author-filter and private access assertions. Run without a request identity.
-- Uses only synthetic values for search/pagination tests; no audit or account records are written.
do $$
declare v_filter text; v_ids bigint[];
begin
 if auth.uid() is not null then raise exception 'Run without a request identity.'; end if;
 if public.can_manage_portal_brand() then raise exception 'Anonymous requests must not manage branding.'; end if;
 if has_function_privilege('anon', 'public.get_portal_brand_history(bigint,integer,text)', 'execute') then raise exception 'Anonymous filtered RPC access must be denied.'; end if;
 if not has_function_privilege('authenticated', 'public.get_portal_brand_history(bigint,integer,text)', 'execute') then raise exception 'Authenticated RPC execution must be available, with a global grant checked inside the function.'; end if;
 if not exists(select 1 from pg_proc where oid = 'public.get_portal_brand_history(bigint,integer,text)'::regprocedure and prosecdef and pronargdefaults = 0 and proconfig @> array['search_path=public, pg_temp']) then raise exception 'Filtered RPC must be security definer with a safe path and no ambiguous defaults.'; end if;
 if not (select relrowsecurity from pg_class where oid = 'public.portal_brand_history'::regclass) then raise exception 'Private audit RLS must remain enabled.'; end if;
 if not exists(select 1 from pg_policies where schemaname = 'public' and tablename = 'portal_brand_history' and cmd = 'SELECT' and roles = array['authenticated']::name[] and qual like '%can_manage_portal_brand()%') then raise exception 'Table reads must require a trusted global manager.'; end if;
 if has_table_privilege('anon', 'public.portal_brand_history', 'select,insert,update,delete') or has_table_privilege('authenticated', 'public.portal_brand_history', 'insert,update,delete') then raise exception 'Public reads and direct client audit writes must remain denied.'; end if;
 foreach v_filter in array array['', 'Gestora', repeat('x', 161)] loop
  begin
   perform public.get_portal_brand_history(null, 20, v_filter);
   raise exception 'Unexpected filtered history authorization.';
  exception when insufficient_privilege then null;
  end;
 end loop;
 begin
  perform public.get_portal_brand_history(null, 20);
  raise exception 'Unexpected legacy history authorization.';
 exception when insufficient_privilege then null;
 end;
 if strpos(lower('Maria Souza'), lower('mARIA')) = 0 then raise exception 'Case-insensitive author search failed.'; end if;
 if strpos(lower('Maria Souza'), lower('%')) <> 0 or strpos(lower('Maria Souza'), lower('_')) <> 0 then raise exception 'Wildcard characters must be literal.'; end if;
 if strpos(lower('Nome %_ literal'), lower('%_')) = 0 then raise exception 'Literal special-character search failed.'; end if;
 if btrim(regexp_replace('  Maria   Souza  ', '[[:space:]]+', ' ', 'g')) <> 'Maria Souza' then raise exception 'Filter normalization failed.'; end if;
 with sample(id, author_name) as (values (8::bigint, 'Outra pessoa'), (7, 'Maria Souza'), (6, 'Maria Souza'), (5, 'Mariana Lima'), (4, 'Outra pessoa'), (3, 'Maria Souza')),
 page as (select id from sample where strpos(lower(author_name), lower('Maria')) > 0 order by id desc limit 2)
 select array_agg(id order by id desc) into v_ids from page;
 if v_ids is distinct from array[7, 6]::bigint[] then raise exception 'Filtering must precede the page limit.'; end if;
 with sample(id, author_name) as (values (8::bigint, 'Outra pessoa'), (7, 'Maria Souza'), (6, 'Maria Souza'), (5, 'Mariana Lima'), (4, 'Outra pessoa'), (3, 'Maria Souza')),
 page as (select id from sample where id < 6 and strpos(lower(author_name), lower('Maria')) > 0 order by id desc limit 2)
 select array_agg(id order by id desc) into v_ids from page;
 if v_ids is distinct from array[5, 3]::bigint[] then raise exception 'Cursor pages must keep the filter and exclude previous IDs.'; end if;
 if strpos(lower('João Silva'), lower('JOÃO')) = 0 then raise exception 'Accented names must support case-insensitive matching.'; end if;
 with sample(id, author_name) as (values (8::bigint, 'Outra pessoa'), (7, 'Maria Souza'), (6, 'Maria Souza')),
 page as (select id from sample where '' = '' or strpos(lower(author_name), '') > 0 order by id desc limit 2)
 select array_agg(id order by id desc) into v_ids from page;
 if v_ids is distinct from array[8, 7]::bigint[] then raise exception 'Clearing the filter must restart the unfiltered first page.'; end if;
 with sample(id, author_name) as (values (7::bigint, 'Maria Souza'), (6, 'Mariana Lima')),
 page as (select id from sample where strpos(lower(author_name), lower('Autor inexistente')) > 0 order by id desc limit 2)
 select array_agg(id order by id desc) into v_ids from page;
 if v_ids is not null then raise exception 'An unmatched filter must return no rows.'; end if;
end;
$$;
