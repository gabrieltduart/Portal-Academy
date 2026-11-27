import { supabase } from "@/lib/api";
import { emptySchoolData } from "@/constants/schoolaiDemo";
import { validateSchoolDraft } from "@/lib/schoolaiRecordValidation";
import { scopeSchoolData } from "@/lib/profileAccess";
import type { School, Membership, SchoolAccess, SchoolData, RecordRequest, SchoolRole, StudentAccount } from "@/types/schoolai";

export async function getSchoolAccess(userId: string): Promise<SchoolAccess[]> {
  const { data: memberships, error } = await supabase.from("schoolai_memberships").select("*").eq("user_id", userId);
  const { data: accounts, error: accountError } = await supabase.from("schoolai_student_accounts").select("student_id,school_id,user_id").eq("user_id", userId);
  if (accountError) throw new Error("Não foi possível verificar seu acesso de aluno. Tente novamente.");
  if (error) throw new Error("Não foi possível consultar seus acessos. Tente novamente.");
  const { data: schools, error: schoolError } = await supabase.from("schoolai_schools").select("*");
  if (schoolError) throw new Error("Não foi possível carregar as escolas.");
  // The authenticated identity comes from AuthProvider; RLS remains authoritative.
  const studentMemberships: Membership[] = (accounts as StudentAccount[] || []).map(account => ({ id: account.student_id, school_id: account.school_id, user_id: account.user_id, role: "student", display_name: "Aluno" }));
  return [...(memberships as Membership[] || []), ...studentMemberships].flatMap(membership => {
    const school = (schools as School[] || []).find(item => item.id === membership.school_id);
    return school ? [{ membership, school }] : [];
  });
}
export async function getSchoolData(schoolId: string, role: SchoolRole, userId: string): Promise<SchoolData> {
  const admin = role === "admin";
  let studentIds: string[] = [];
  if (role === "student") {
    const { data, error } = await supabase.from("schoolai_student_accounts").select("student_id").eq("school_id", schoolId).eq("user_id", userId);
    if (error) throw new Error("Não foi possível verificar sua matrícula autorizada.");
    studentIds = (data || []).map(account => account.student_id as string);
  }
  const kinds = ["classes", "students", "memberships", "grades", "attendance", "tasks", "notices", "submissions", ...(admin ? ["finance"] : [])];
  const results = await Promise.all(kinds.map(kind => supabase.from(`schoolai_${kind}`).select("*").eq("school_id", schoolId)));
  const failed = results.find(result => result.error);
  if (failed?.error) throw new Error("Não foi possível carregar os registros da escola. Verifique sua conexão e tente novamente.");
  const values = Object.fromEntries(kinds.map((kind, index) => [kind === "memberships" ? "members" : kind, results[index].data || []]));
  return scopeSchoolData({ ...emptySchoolData(), ...values } as SchoolData, role, userId, studentIds);
}
export async function createSchool(name: string) {
  const { data, error } = await supabase.rpc("create_schoolai_school", { p_name: name });
  if (error) throw new Error(error.message);
  return data as string;
}
export async function saveSchoolRecord(schoolId: string, request: RecordRequest, data: SchoolData) {
  validateSchoolDraft(data, request);
  if (request.kind === "members") {
    const { error } = await supabase.rpc("add_schoolai_member", { p_school_id: schoolId, p_email: request.values.email, p_role: request.values.role, p_name: request.values.display_name });
    if (error) throw new Error(error.message);
    return;
  }
  const values: Record<string, unknown> = { ...request.values, school_id: schoolId };
  if (values.teacher_id === "") values.teacher_id = null;
  if (values.guardian_user_id === "") values.guardian_user_id = null;
  if (request.kind === "grades") values.score = Number(values.score);
  if (request.kind === "finance") values.amount = Number(values.amount);
  if (["grades", "attendance", "submissions"].includes(request.kind)) {
    const student = data.students.find(item => item.id === values.student_id);
    if (!student) throw new Error("Selecione um aluno disponível.");
    values.class_id = student.class_id;
  }
  const table = supabase.from(`schoolai_${request.kind}`);
  const { data: saved, error } = request.id ? await table.update(values).eq("id", request.id).eq("school_id", schoolId).select("id") : await table.insert(values).select("id");
  if (error) throw new Error(error.code === "23505" ? "Já existe um registro para essa combinação. Edite o registro existente." : error.code === "42501" ? "Sua conta não tem permissão para esta ação." : error.message);
  if (!saved?.length) throw new Error("O registro não foi salvo. Verifique as permissões de sua conta.");
}
