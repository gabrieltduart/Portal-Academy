-- Non-destructive assertions for global branding; run without a request identity.
do $$ begin
 if auth.uid() is not null then raise exception 'Run without a request identity.'; end if;
 if public.can_manage_portal_brand() then raise exception 'Anonymous branding authorization must be denied.'; end if;
 if has_function_privilege('anon', 'public.save_portal_brand(text)', 'execute') then raise exception 'Anonymous saves must be denied.'; end if;
 if has_table_privilege('authenticated', 'public.portal_brand_settings', 'insert,update,delete') then raise exception 'Direct branding writes must be denied.'; end if;
 if has_table_privilege('authenticated', 'public.portal_brand_managers', 'insert,update,delete') then raise exception 'Self-authorization must be denied.'; end if;
 if not has_table_privilege('anon', 'public.portal_brand_settings', 'select') then raise exception 'Public branding reads must be allowed.'; end if;
 if has_table_privilege('anon', 'public.portal_brand_managers', 'select') then raise exception 'Public authorization disclosure must be denied.'; end if;
 if (select count(*) from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'public' and c.relname in ('portal_brand_settings', 'portal_brand_managers') and c.relrowsecurity) <> 2 then raise exception 'Both branding tables must enable RLS.'; end if;
 begin
  perform public.save_portal_brand('Unauthorized rename');
  raise exception 'unexpected authorization';
 exception when raise_exception then
  if sqlerrm not like 'Sua conta não está autorizada%' then raise; end if;
 end;
end; $$;
