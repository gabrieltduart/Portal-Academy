-- Non-destructive authorization checks for public decorative login backgrounds.
-- Does not publish logos, insert user records, or alter saved settings.
do $$ begin
 if auth.uid() is not null then raise exception 'Run without a request identity.'; end if;
 if not (select relrowsecurity from pg_class where oid='public.portal_appearance_settings'::regclass) then raise exception 'Appearance RLS must remain enabled.'; end if;
 if has_table_privilege('anon','public.portal_appearance_settings','insert,update,delete') or has_table_privilege('authenticated','public.portal_appearance_settings','insert,update,delete') then raise exception 'Direct appearance writes must be denied.'; end if;
 if has_function_privilege('anon','public.save_portal_appearance(text,integer,integer,bigint,boolean)','execute') then raise exception 'Anonymous publishing must be denied.'; end if;
 if not has_function_privilege('authenticated','public.save_portal_appearance(text,integer,integer,bigint,boolean)','execute') then raise exception 'Authenticated RPC execution is required.'; end if;
 if not exists(select 1 from pg_proc where oid='public.save_portal_appearance(text,integer,integer,bigint,boolean)'::regprocedure and prosecdef and proconfig @> array['search_path=public, pg_temp']) then raise exception 'A safe definer search path is required.'; end if;
 if not exists(select 1 from storage.buckets where id='portal-background-logos' and public and file_size_limit=2097152 and allowed_mime_types = array['image/png','image/jpeg','image/webp']) then raise exception 'Bucket size and MIME constraints must be enabled.'; end if;
 if not exists(select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='authenticated_insert_managed_portal_logos' and with_check like '%can_manage_portal_brand()%') then raise exception 'Uploads require trusted global authorization.'; end if;
 begin
  perform public.save_portal_appearance(null,8,65,0,false);
  raise exception 'Anonymous publishing unexpectedly succeeded.';
 exception when insufficient_privilege then null;
 end;
end $$;
select 'public_login_appearance_security_checks_passed' as result;
