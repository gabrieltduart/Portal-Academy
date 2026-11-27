import { z } from "zod";
import { supabase } from "@/lib/api";
import type { AcademicEntryResult, EntryKind } from "@/types/academicEntry";

export async function canRegisterStudentRecords(studentId: string): Promise<boolean> {
  const { data, error } = await supabase.from("academy_record_owners").select("student_id").eq("student_id", studentId).maybeSingle();
  if (error) throw new Error("Não foi possível verificar a permissão de cadastro. Tente novamente.");
  return !!data;
}
export async function saveAcademicEntry(kind: EntryKind, values: Record<string, string>, studentId?: string, periodId?: string): Promise<AcademicEntryResult> {
  const cleaned = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]));
  const { data, error } = kind === "student"
    ? await supabase.rpc("register_academy_student", { p_data: cleaned })
    : await supabase.rpc("add_academy_record", { p_student_id: studentId, p_period_id: periodId || null, p_kind: kind, p_data: cleaned });
  if (error) {
    console.error("Cadastro acadêmico: falha", { kind, code: error.code });
    throw new Error(error.code === "P0001" ? error.message : error.code === "22P02" || error.code === "22007" || error.code === "22008" ? "Confira as datas e os números informados." : "Não foi possível salvar. Verifique sua conexão e tente novamente; os registros existentes não foram alterados.");
  }
  if (kind === "student") return z.object({ studentId: z.string().uuid(), periodId: z.string().uuid() }).parse(data);
  if (!studentId || typeof data !== "string") throw new Error("O cadastro não retornou uma confirmação válida. Atualize antes de tentar novamente.");
  return { studentId, periodId: kind === "period" ? data : periodId };
}
