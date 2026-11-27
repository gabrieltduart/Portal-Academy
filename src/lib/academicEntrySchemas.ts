import { z } from "zod";
import { ACADEMIC_FIELDS } from "@/constants/academicFields";
import { schoolDay } from "@/lib/journeyMetrics";
import type { AcademicPeriodRange, EntryKind } from "@/types/academicEntry";

export function academicEntrySchema(kind: EntryKind, range?: AcademicPeriodRange) {
  return z.record(z.string()).superRefine((values, ctx) => {
    const issue = (key: string, message: string) => ctx.addIssue({ code: z.ZodIssueCode.custom, path: [key], message });
    for (const field of ACADEMIC_FIELDS[kind]) {
      const value = (values[field.name] || "").trim();
      if (!value) { if (field.required) issue(field.name, "Preencha este campo."); continue; }
      if (value.length > (field.maxLength || 150)) issue(field.name, `Use até ${field.maxLength || 150} caracteres.`);
      if (field.options && !field.options.some(o => o.value === value)) issue(field.name, "Selecione uma opção válida.");
      if (field.type === "decimal") {
        const number = Number(value.replace(",", "."));
        if (!/^\d+(?:[.,]\d{1,2})?$/.test(value) || !Number.isFinite(number) || number < (field.min ?? 0) || number > (field.max ?? 100)) issue(field.name, `Informe um valor de ${field.min ?? 0} a ${field.max ?? 100}.`);
      }
      if (field.type === "date" && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)))) issue(field.name, "Informe uma data válida.");
    }
    if (values.start && values.end) {
      if (values.end < values.start) issue("end", "O fim precisa ser igual ou posterior ao início.");
      else if ((Date.parse(values.end) - Date.parse(values.start)) / 86400000 > 366) issue("end", "O período deve ter no máximo 366 dias.");
    }
    if (range && values.date && (values.date < range.start || values.date > range.end)) issue("date", "Escolha uma data dentro do período selecionado.");
    if ((kind === "attendance" || kind === "engagement") && values.date > schoolDay()) issue("date", "Não registre uma aula futura.");
    if (kind === "task") {
      if (values.status === "pendente" && values.grade) issue("grade", "Atividades pendentes não têm nota.");
      if (values.status === "pendente" && values.submittedAt) issue("submittedAt", "Atividades pendentes não têm entrega.");
      if (values.status === "avaliado" && !values.grade) issue("grade", "Informe a nota da atividade avaliada.");
      if (values.grade && values.status !== "avaliado") issue("status", "Selecione Avaliada para informar uma nota.");
      if (values.submittedAt > schoolDay()) issue("submittedAt", "A entrega não pode ser futura.");
    }
  });
}
