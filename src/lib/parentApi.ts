import { supabase } from "@/lib/api";
import { journeySchema } from "@/lib/journeySchemas";
import type { PeriodChoice, StudentChoice } from "@/types/sofia";

export async function getLinkedStudents(): Promise<StudentChoice[]> {
  const { data, error } = await supabase.from("academy_students").select("id,name,grade,class_name,school_name").order("name");
  if (error) throw new Error("Não foi possível carregar os alunos vinculados. Tente novamente.");
  return (data || []).map(s => ({ id: s.id, name: s.name, grade: s.grade, className: s.class_name, schoolName: s.school_name }));
}
export async function getStudentPeriods(studentId: string): Promise<PeriodChoice[]> {
  const { data, error } = await supabase.from("academy_periods").select("id,label,kind,start_date,end_date").eq("student_id", studentId).order("start_date", { ascending: false });
  if (error) throw new Error("Não foi possível carregar os períodos escolares.");
  return (data || []).map(p => ({ id: p.id, label: p.label, kind: p.kind, start: p.start_date, end: p.end_date }));
}
export async function getStudentJourney(studentId: string, periodId: string) {
  const { data, error } = await supabase.rpc("get_academy_journey", { p_student_id: studentId, p_period_id: periodId });
  if (error) throw new Error("Não foi possível carregar os registros acadêmicos. Tente novamente.");
  const result = journeySchema.safeParse(data);
  if (!result.success) throw new Error("Os registros estão indisponíveis ou o aluno não está vinculado à sua conta.");
  return result.data;
}
