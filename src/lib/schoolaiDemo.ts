import type { SchoolData, SchoolRole, RecordRequest, SchoolRecord } from "@/types/schoolai";
import { validateSchoolDraft } from "@/lib/schoolaiRecordValidation";
import { scopeSchoolData } from "@/lib/profileAccess";
export function visibleDemoData(data: SchoolData, role: SchoolRole): SchoolData {
  return scopeSchoolData(data, role, `demo-${role}`, role === "student" ? ["s1"] : []);
}
export function applyDemoRecord(data: SchoolData, request: RecordRequest): SchoolData {
  validateSchoolDraft(data, request);
  const original = data[request.kind].find(item => item.id === request.id);
  const values: Record<string, unknown> = { ...request.values, id: request.id || crypto.randomUUID(), school_id: "demo-school", created_at: original && "created_at" in original ? original.created_at : new Date().toISOString() };
  if (request.kind === "members") { values.user_id = crypto.randomUUID(); delete values.email; }
  if (request.kind === "grades") values.score = Number(values.score);
  if (request.kind === "finance") values.amount = Number(values.amount);
  if (["grades", "attendance", "submissions"].includes(request.kind)) values.class_id = data.students.find(student => student.id === values.student_id)?.class_id;
  if (values.teacher_id === "") values.teacher_id = null;
  if (values.guardian_user_id === "") values.guardian_user_id = null;
  const list = data[request.kind] as SchoolRecord[];
  const duplicates = list.some(item => item.id !== request.id && (request.kind === "grades" ? "student_id" in item && "term" in item && item.student_id === values.student_id && item.subject === values.subject && item.term === values.term : request.kind === "attendance" ? "student_id" in item && "date" in item && item.student_id === values.student_id && item.date === values.date : request.kind === "submissions" ? "task_id" in item && item.student_id === values.student_id && item.task_id === values.task_id : false));
  if (duplicates) throw new Error("Já existe um registro. Edite o registro existente.");
  return { ...data, [request.kind]: request.id ? list.map(item => item.id === request.id ? { ...item, ...values } : item) : [...list, values] } as SchoolData;
}
