import { z } from "zod";
import type { SchoolFieldSpec } from "@/types/schoolaiForms";
export const schoolCreateSchema = z.object({ name: z.string().trim().min(2, "Informe pelo menos 2 caracteres.").max(120, "Use até 120 caracteres.") });
export function schoolRecordSchema(fields: SchoolFieldSpec[]) {
  const shape: Record<string, z.ZodType<string>> = {};
  for (const field of fields) {
    shape[field.name] = z.string().trim().superRefine((value, ctx) => {
      const fail = (message: string) => ctx.addIssue({ code: z.ZodIssueCode.custom, message });
      if (!value) { if (!field.optional) fail("Preencha este campo."); return; }
      if (field.type === "number") { if (!Number.isFinite(Number(value)) || Number(value) < (field.name === "amount" ? 0.01 : 0) || Number(value) > (field.max || 10) || !/^\d+(\.\d{1,2})?$/.test(value)) fail(`Informe um valor válido de ${field.name === "amount" ? "0,01" : "0"} a ${field.max || 10}, com até duas casas decimais.`); }
      else if (field.type === "date") { if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value) fail("Informe uma data válida."); }
      else if (field.type === "select") { if (!field.options?.some(option => option.value === value)) fail("Selecione uma opção disponível."); }
      else if (field.type === "email") { if (!z.string().email().safeParse(value).success || value.length > 254) fail("Informe um e-mail válido."); }
      else if (value.length < 2 || value.length > (field.max || 120)) fail(`Use de 2 a ${field.max || 120} caracteres.`);
    });
  }
  return z.object(shape);
}
