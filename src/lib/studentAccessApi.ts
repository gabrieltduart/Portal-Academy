import { supabase } from "@/lib/api";
import { z } from "zod";
export const studentAccountSchema = z.object({ studentId: z.string().min(1, "Selecione uma matrícula."), email: z.string().trim().email("Informe um e-mail válido.").max(254) });
export type StudentAccountValues = z.infer<typeof studentAccountSchema>;
export async function linkStudentAccount(schoolId: string, values: StudentAccountValues): Promise<void> {
  const input = studentAccountSchema.parse(values);
  const { error } = await supabase.rpc("link_schoolai_student_account", { p_school_id: schoolId, p_student_id: input.studentId, p_email: input.email });
  if (error) throw new Error(error.code === "23505" ? "Já existe um acesso para esta matrícula ou conta. O vínculo anterior não foi alterado." : error.message);
  console.log("Student account linked", { schoolId });
}
