import { supabase } from "@/lib/api";
import { healthSheetSchema, healthCompletionSchema, healthGrantSchema, healthStaffItemSchema, healthFormSchema, normalizeHealthForm } from "@/lib/healthSchemas";
import type { HealthFormValues } from "@/types/health";

function checkHealthError(error: { message: string } | null) {
  if (error) throw new Error(`Não foi possível acessar a ficha de saúde: ${error.message}`);
}
export async function getHealthSheet(studentId: string, sheetId?: string) {
  const { data, error } = await supabase.rpc("get_academy_health_sheet", { p_student_id: studentId, p_sheet_id: sheetId || null });
  checkHealthError(error);
  return data ? healthSheetSchema.parse(data) : null;
}
export async function saveHealthSheet(studentId: string, values: HealthFormValues, updatedAt?: string) {
  const cleaned = normalizeHealthForm(healthFormSchema.parse(values));
  const { data, error } = await supabase.rpc("save_academy_health_sheet", { p_student_id: studentId, p_data: cleaned, p_expected_updated_at: updatedAt || null });
  checkHealthError(error);
  return data as string;
}
export async function getHealthCompletion() {
  const { data, error } = await supabase.rpc("get_academy_health_completion");
  checkHealthError(error); return healthCompletionSchema.array().parse(data || []);
}
export async function getHealthGrants(userId: string) {
  const { data, error } = await supabase.from("academy_health_staff_grants").select("student_id,user_id,role,active").eq("user_id", userId).eq("active", true);
  checkHealthError(error); return healthGrantSchema.array().parse(data || []);
}
export async function getHealthStaffList() {
  const { data, error } = await supabase.rpc("get_academy_health_staff_list");
  checkHealthError(error); return healthStaffItemSchema.array().parse(data || []);
}
