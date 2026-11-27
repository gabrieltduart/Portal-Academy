import { z } from "zod";
import { CONDITION_VALUES, RESOURCE_VALUES } from "@/constants/healthFields";

const detail = z.string().trim().max(2000, "Use até 2000 caracteres.");
const answer = z.enum(["", "yes", "no"]).refine(value => value !== "", "Escolha sim ou não.");
export const healthFormSchema = z.object({
  conditions: z.array(z.enum(CONDITION_VALUES)).min(1, "Selecione uma condição ou a opção não possui."),
  otherCondition: detail, diagnosisDetails: detail,
  allergies: answer, allergyDetails: detail,
  medications: answer, medicationDetails: detail,
  resources: z.array(z.enum(RESOURCE_VALUES)).min(1, "Selecione um recurso ou a opção nenhum."),
  privacyAccepted: z.boolean().refine(value => value, "Autorize o armazenamento para salvar a ficha."),
  shareWithStaff: z.boolean(),
}).superRefine((values, context) => {
  for (const key of ["conditions", "resources"] as const) {
    if (values[key].includes("none") && values[key].length > 1) context.addIssue({ code: "custom", path: [key], message: "A opção nenhum não pode ser combinada com outras." });
    if (new Set<string>(values[key]).size !== values[key].length) context.addIssue({ code: "custom", path: [key], message: "Remova as opções duplicadas." });
  }
  if (values.conditions.includes("other") && !values.otherCondition) context.addIssue({ code: "custom", path: ["otherCondition"], message: "Descreva a outra condição." });
  if (values.allergies === "yes" && !values.allergyDetails) context.addIssue({ code: "custom", path: ["allergyDetails"], message: "Informe a alergia ou restrição alimentar." });
  if (values.medications === "yes" && !values.medicationDetails) context.addIssue({ code: "custom", path: ["medicationDetails"], message: "Informe os medicamentos, horários ou cuidados específicos." });
});
export const healthSheetSchema = z.object({
  id: z.string().uuid(), student_id: z.string().uuid(), user_id: z.string().uuid(),
  form_data: healthFormSchema, share_with_staff: z.boolean(), consent_version: z.string(),
  consent_at: z.string(), created_at: z.string(), updated_at: z.string(),
});
export const healthCompletionSchema = z.object({ studentId: z.string().uuid(), completed: z.boolean() });
export const healthStaffItemSchema = z.object({ id: z.string().uuid(), studentId: z.string().uuid(), studentName: z.string(), parentName: z.string(), updatedAt: z.string() });
export const healthGrantSchema = z.object({ student_id: z.string().uuid(), user_id: z.string().uuid(), role: z.enum(["pedagogical", "health"]), active: z.boolean() });
export type HealthFormValues = z.infer<typeof healthFormSchema>;
export const HEALTH_FORM_DEFAULTS: HealthFormValues = {
  conditions: [], otherCondition: "", diagnosisDetails: "", allergies: "", allergyDetails: "",
  medications: "", medicationDetails: "", resources: [], privacyAccepted: false, shareWithStaff: false,
};
export function normalizeHealthForm(values: HealthFormValues): HealthFormValues {
  return { ...values, otherCondition: values.conditions.includes("other") ? values.otherCondition : "",
    allergyDetails: values.allergies === "yes" ? values.allergyDetails : "",
    medicationDetails: values.medications === "yes" ? values.medicationDetails : "" };
}
