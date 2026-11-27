-- read-only regression checks for appointment and messaging security
-- run with a trusted SQL operator; every passed value must be true
-- no accounts, appointments or messages are created or modified
select 'all_support_tables_have_rls' as check_name,
 count(*)=5 and bool_and(c.relrowsecurity) as passed
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public' and c.relname in (
 'academy_support_contacts','academy_support_slots','academy_support_appointments',
 'academy_support_threads','academy_support_messages'
)
union all
select 'no_direct_authenticated_writes', not exists(
 select 1 from unnest(array[
 'academy_support_contacts','academy_support_slots','academy_support_appointments',
 'academy_support_threads','academy_support_messages'
 ]) t where has_table_privilege('authenticated','public.'||t,'insert,update,delete')
)
union all
select 'anonymous_rpc_blocked',
 not has_function_privilege('anon','public.send_academy_support_message(uuid,text,uuid)','execute')
 and not has_function_privilege('anon','public.request_academy_support_appointment(uuid,text)','execute')
union all
select 'authenticated_rpc_available',
 has_function_privilege('authenticated','public.get_academy_support_slots(uuid)','execute')
 and has_function_privilege('authenticated','public.publish_academy_support_slot(uuid,timestamptz,timestamptz,text,text)','execute')
union all
select 'unrelated_inbox_hidden',
 public.get_academy_support_inbox('00000000-0000-0000-0000-000000000001') is null
union all
select 'unrelated_conversation_hidden',
 not public.academy_support_can_read_thread('00000000-0000-0000-0000-000000000001')
union all
select 'double_booking_guard_present', exists(
 select 1 from pg_indexes where schemaname='public'
 and indexname='academy_support_active_slot_idx' and indexdef like 'CREATE UNIQUE INDEX%'
);
