-- Non-destructive EscolaAI authorization checks. No records are created or changed.
-- Run as the database operator with no authenticated request JWT.
select 'all_schoolai_tables_have_rls' as check_name,bool_and(c.relrowsecurity) as passed from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relname like 'schoolai_%' and c.relkind='r'
union all select 'anonymous_cannot_create_school',not has_function_privilege('anon','public.create_schoolai_school(text)','execute')
union all select 'anonymous_cannot_link_member',not has_function_privilege('anon','public.add_schoolai_member(uuid,text,text,text)','execute')
union all select 'memberships_not_directly_writable',not has_table_privilege('authenticated','public.schoolai_memberships','insert,update,delete')
union all select 'school_owner_not_directly_writable',not has_table_privilege('authenticated','public.schoolai_schools','insert,update,delete')
union all select 'anonymous_cannot_read_finance',not has_table_privilege('anon','public.schoolai_finance','select')
union all select 'delete_access_denied',not has_table_privilege('authenticated','public.schoolai_students','delete')
union all select 'no_identity_cannot_read_student',not public.schoolai_can_student('00000000-0000-0000-0000-000000000001')
union all select 'no_identity_cannot_write_class',not public.schoolai_can_class('00000000-0000-0000-0000-000000000001',true);
-- Unauthorized RPCs must reject before data writes.
do $$ begin
 if auth.uid() is not null then raise exception 'Run the diagnostic without a request identity.'; end if;
 begin perform public.create_schoolai_school('Unauthorized test'); raise exception 'unexpected authorization';
 exception when raise_exception then if sqlerrm<>'Entre para criar sua escola.' then raise; end if; end;
 begin perform public.add_schoolai_member('00000000-0000-0000-0000-000000000001','nobody@example.com','teacher','Unauthorized test'); raise exception 'unexpected authorization';
 exception when raise_exception then if sqlerrm<>'Somente a administração da escola pode vincular contas.' then raise; end if; end;
end; $$;
