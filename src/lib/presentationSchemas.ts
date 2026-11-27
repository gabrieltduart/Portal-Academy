import { z } from "zod";
export const presentationBookingSchema = z.object({
  slotId: z.string().min(1, "Escolha um horário de exemplo."),
  subject: z.string().trim().min(3, "Escreva pelo menos 3 caracteres.").max(150, "Use até 150 caracteres."),
});
export const presentationMessageSchema = z.object({ content: z.string().trim().min(1, "Escreva uma mensagem de teste.").max(2000, "Use até 2000 caracteres.") });
export const presentationPreferencesSchema = z.object({ email: z.boolean(), whatsapp: z.boolean(), consent: z.boolean().refine(Boolean, "Confirme que este envio será apenas simulado.") }).refine(values => values.email || values.whatsapp, { path: ["email"], message: "Selecione pelo menos um canal." });
export const presentationSlotSchema = z.object({
  kind: z.enum(["psychology", "school"]), start: z.string().min(1, "Informe uma data e hora."),
  format: z.enum(["online", "presencial"]),
}).refine(values => Number.isFinite(new Date(values.start).getTime()) && new Date(values.start).getTime() > Date.now(), { path: ["start"], message: "Escolha um horário futuro." });
export type PresentationBookingValues = z.infer<typeof presentationBookingSchema>;
export type PresentationMessageValues = z.infer<typeof presentationMessageSchema>;
export type PresentationPreferencesValues = z.infer<typeof presentationPreferencesSchema>;
export type PresentationSlotValues = z.infer<typeof presentationSlotSchema>;
