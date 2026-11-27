-- non-destructive health authorization and validation checks
-- run as a Cloud administrator, without a user JWT; does not insert health or student records
select 'health_rls_enabled' as check_name, count(*)=3 and bool_and(c.relrowsecurity) as passed
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public' and c.relname in ('academy_health_sheets','academy_health_staff_grants','academy_health_audit')
union all select 'no_direct_sheet_access',not has_table_privilege('authenticated','public.academy_health_sheets','select,insert,update,delete')
union all select 'no_anonymous_read',not has_function_privilege('anon','public.get_academy_health_sheet(uuid,uuid)','execute')
union all select 'no_anonymous_save',not has_function_privilege('anon','public.save_academy_health_sheet(uuid,jsonb,timestamptz)','execute')
union all select 'no_self_staff_approval',not has_table_privilege('authenticated','public.academy_health_staff_grants','insert,update,delete')
union all select 'audit_is_private',not has_table_privilege('authenticated','public.academy_health_audit','select,insert,update,delete')
union all select 'academic_context_excludes_health',position('academy_health' in pg_get_functiondef('public.get_academy_journey(uuid,uuid)'::regprocedure))=0
union all select 'staff_read_requires_current_link',position('g.user_id=v_sheet.user_id' in pg_get_functiondef('public.get_academy_health_sheet(uuid,uuid)'::regprocedure))>0;

do $$
declare v_valid jsonb := '{"conditions":["none"],"otherCondition":"","diagnosisDetails":"","allergies":"no","allergyDetails":"","medications":"no","medicationDetails":"","resources":["none"],"privacyAccepted":true,"shareWithStaff":false}';
begin
 perform public.validate_academy_health_form(v_valid);
 begin
  perform public.validate_academy_health_form(jsonb_set(v_valid,'{conditions}','["none","autism"]'));
  raise exception 'unexpected validation success';
 exception when raise_exception then
  if sqlerrm<>'A opção nenhum não pode ser combinada com outras.' then raise; end if;
 end;
 begin
  perform public.validate_academy_health_form(jsonb_set(v_valid,'{allergies}','"yes"'));
  raise exception 'unexpected validation success';
 exception when raise_exception then
  if sqlerrm<>'Descreva a alergia, restrição ou cuidado de rotina.' then raise; end if;
 end;
 begin
  perform public.validate_academy_health_form(jsonb_set(v_valid,'{privacyAccepted}','false'));
  raise exception 'unexpected consent success';
 exception when raise_exception then
  if sqlerrm<>'Confirme a autorização para armazenar a ficha.' then raise; end if;
 end;
 begin
  perform public.save_academy_health_sheet('00000000-0000-0000-0000-000000000001',v_valid);
  raise exception 'unexpected unauthorized save';
 exception when raise_exception then
  if sqlerrm<>'A escola precisa vincular um aluno real à sua conta antes do preenchimento.' then raise; end if;
 end;
 begin
  perform public.get_academy_health_sheet('00000000-0000-0000-0000-000000000001');
  raise exception 'unexpected unauthorized read';
 exception when raise_exception then
  if sqlerrm<>'Entre novamente para consultar a ficha.' then raise; end if;
 end;
 begin
  perform public.validate_academy_health_form(jsonb_set(v_valid,'{resources}','["unknown"]'));
  raise exception 'unexpected unknown resource success';
 exception when raise_exception then
  if sqlerrm<>'Opção de saúde não reconhecida.' then raise; end if;
 end;
 begin
  perform public.validate_academy_health_form(jsonb_set(v_valid,'{resources}','["mobility","mobility"]'));
  raise exception 'unexpected duplicate resource success';
 exception when raise_exception then
  if sqlerrm<>'Remova as opções duplicadas.' then raise; end if;
 end;
 begin
  perform public.validate_academy_health_form(jsonb_set(v_valid,'{conditions}','["other"]'));
  raise exception 'unexpected missing detail success';
 exception when raise_exception then
  if sqlerrm<>'Descreva a outra condição.' then raise; end if;
 end;
end; $$;
