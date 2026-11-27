import { z } from "zod";

export const parentAuthSchema = z.object({
  email: z.string().trim().email("Informe um e-mail válido."),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres."),
  token: z.string().optional(),
});
export type ParentAuthValues = z.infer<typeof parentAuthSchema>;
export const loginSchema = parentAuthSchema.extend({ password: z.string().min(1, "Digite sua senha.") });
export const recoveryEmailSchema = parentAuthSchema.pick({ email: true });
export const recoveryCodeSchema = recoveryEmailSchema.extend({ token: z.string().regex(/^\d{4}$/, "Informe o código de 4 dígitos.") });
export const newPasswordSchema = z.object({
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres."),
  confirmPassword: z.string().min(1, "Confirme sua nova senha."),
}).refine(values => values.password === values.confirmPassword, { message: "As senhas precisam ser iguais.", path: ["confirmPassword"] });
export type RecoveryEmailValues = z.infer<typeof recoveryEmailSchema>;
export type RecoveryCodeValues = z.infer<typeof recoveryCodeSchema>;
export type NewPasswordValues = z.infer<typeof newPasswordSchema>;
