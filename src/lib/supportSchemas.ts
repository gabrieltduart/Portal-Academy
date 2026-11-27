import { z } from "zod";

export const supportContactSchema = z.object({
  id: z.string().uuid(), user_id: z.string().uuid(), display_name: z.string(), school_name: z.string(),
  role: z.enum(["psychologist", "coordinator", "teacher", "office"]), crp: z.string().nullable(),
  description: z.string(), active: z.boolean(), verified: z.boolean(),
});
export const supportSlotSchema = z.object({
  id: z.string().uuid(), contact_id: z.string().uuid(), starts_at: z.string(), ends_at: z.string(),
  format: z.enum(["online", "presencial"]), location: z.string(),
});
export const supportThreadSchema = z.object({
  id: z.string().uuid(), user_id: z.string().uuid(), contact_id: z.string().uuid(),
  created_at: z.string(), parent_name: z.string().optional(),
});
export const supportMessageSchema = z.object({
  id: z.string().uuid(), thread_id: z.string().uuid(), user_id: z.string().uuid(),
  content: z.string(), created_at: z.string(),
});
export const supportAppointmentSchema = z.object({
  id: z.string().uuid(), user_id: z.string().uuid(), contact_id: z.string().uuid(), slot_id: z.string().uuid(),
  subject: z.string(), status: z.enum(["solicitado", "confirmado", "recusado", "cancelado", "realizado"]),
  created_at: z.string(), updated_at: z.string(), parent_name: z.string().optional(),
  contact: supportContactSchema.nullable(), slot: supportSlotSchema.nullable(),
});
export const supportInboxSchema = z.object({ threads: z.array(supportThreadSchema), appointments: z.array(supportAppointmentSchema) });
const acknowledgment = z.boolean().refine(value => value, "Confirme que leu as orientações deste canal.");
export const bookingSchema = z.object({
  slotId: z.string().uuid("Selecione um horário publicado."),
  subject: z.string().trim().min(3, "Informe um assunto com pelo menos 3 caracteres.").max(150, "Use até 150 caracteres."),
  acknowledged: acknowledgment,
});
export const supportMessageFormSchema = z.object({
  content: z.string().trim().min(1, "Escreva sua mensagem.").max(2000, "Use até 2000 caracteres."),
  acknowledged: acknowledgment,
});
export const publishSlotSchema = z.object({
  start: z.string().min(1, "Informe a data e hora."), end: z.string().min(1, "Informe o término."),
  format: z.enum(["online", "presencial"]), location: z.string().trim().min(2, "Informe o local ou como acessar.").max(300, "Use até 300 caracteres."),
}).superRefine((data, ctx) => {
  const start = Date.parse(`${data.start}:00-03:00`), end = Date.parse(`${data.end}:00-03:00`);
  if (!Number.isFinite(start) || start <= Date.now()) ctx.addIssue({ code: "custom", path: ["start"], message: "Escolha uma data futura, no horário de Brasília." });
  if (!Number.isFinite(end) || end <= start || end - start > 14400000) ctx.addIssue({ code: "custom", path: ["end"], message: "O término deve ser após o início, com duração de até 4 horas." });
});
export type BookingValues = z.infer<typeof bookingSchema>;
export type MessageValues = z.infer<typeof supportMessageFormSchema>;
export type PublishSlotValues = z.infer<typeof publishSlotSchema>;
