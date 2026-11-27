-- Non-destructive audit-security assertions. Run without an application request identity.
-- No real renames, account changes, audit insertions or cleanup are performed.
do $$ begin
 if auth.uid() is not null then raise exception 'Run without a request identity.'; end if;
 if public.can_manage_portal_brand() then raise exception 'An anonymous request cannot manage the brand.'; end if;
 if not (select relrowsecurity from pg_class where oid = 'public.portal_brand_history'::regclass) then raise exception 'Audit RLS must be enabled.'; end if;
 if has_table_privilege('anon', 'public.portal_brand_history', 'select,insert,update,delete') then raise exception 'Anonymous audit access must be denied.'; end if;
 if has_table_privilege('authenticated', 'public.portal_brand_history', 'insert,update,delete') then raise exception 'Client audit writes must be denied.'; end if;
 if has_sequence_privilege('authenticated', 'public.portal_brand_history_id_seq', 'usage,select,update') then raise exception 'Direct client audit sequence access must be denied.'; end if;
 if has_function_privilege('anon', 'public.get_portal_brand_history(bigint,integer)', 'execute') then raise exception 'Anonymous history RPC access must be denied.'; end if;
 if has_function_privilege('authenticated', 'public.record_portal_brand_change()', 'execute') then raise exception 'Clients must not invoke the audit trigger function.'; end if;
 if not exists(select 1 from pg_policies where schemaname = 'public' and tablename = 'portal_brand_history' and cmd = 'SELECT' and roles = array['authenticated']::name[] and qual like '%can_manage_portal_brand()%') then raise exception 'History reads must require an active brand manager grant.'; end if;
 if exists(select 1 from pg_policies where schemaname = 'public' and tablename = 'portal_brand_history' and cmd <> 'SELECT') then raise exception 'Audit client writes must have no policies.'; end if;
 if not exists(select 1 from pg_trigger where tgrelid = 'public.portal_brand_settings'::regclass and tgname = 'portal_brand_name_history' and tgenabled = 'O' and not tgisinternal) then raise exception 'Automatic name-change auditing must be enabled.'; end if;
 begin
  perform public.get_portal_brand_history(null, 20);
  raise exception 'Unexpected audit authorization.';
 exception when insufficient_privilege then null;
 end;
end; $$;
