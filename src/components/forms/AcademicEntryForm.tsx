import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save, CircleAlert } from "lucide-react";
import { ACADEMIC_FIELDS, ENTRY_HELP, ENTRY_LABELS } from "@/constants/academicFields";
import { academicEntrySchema } from "@/lib/academicEntrySchemas";
import { useAcademicEntry } from "@/hooks/useAcademicEntry";
import AcademicField from "@/components/forms/AcademicField";
import type { AcademicEntryProps } from "@/types/academicEntry";

export default function AcademicEntryForm(props: AcademicEntryProps) {
  const { kind, range, studentId, periodId } = props;
  const defaults = Object.fromEntries(ACADEMIC_FIELDS[kind].map(field => [field.name, ""]));
  const form = useForm<Record<string, string>>({ resolver: zodResolver(academicEntrySchema(kind, range)), defaultValues: defaults });
  const mutation = useAcademicEntry(props);
  const missingPeriod = kind !== "student" && kind !== "period" && (!studentId || !periodId);
  return <section className="space-y-4 rounded-3xl border border-border bg-card p-4 shadow-card sm:p-6">
    <h2 className="font-heading text-xl font-semibold">{ENTRY_LABELS[kind]}</h2>
    <p className="text-base leading-relaxed">{ENTRY_HELP[kind]}</p>
    {missingPeriod && <p role="status" className="rounded-xl bg-accent p-4 text-base">Cadastre ou selecione um período antes de inserir este registro.</p>}
    <FormProvider {...form}><form onSubmit={form.handleSubmit(values => mutation.mutate(values, { onSuccess: () => form.reset(defaults) }))} noValidate className="space-y-6">
      <fieldset disabled={mutation.isPending || missingPeriod} className="grid min-w-0 gap-4 sm:grid-cols-2">
        {ACADEMIC_FIELDS[kind].map(field => <div key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : "min-w-0"}><AcademicField field={field} range={range} disabled={mutation.isPending || missingPeriod} pastOnly={kind === "attendance" || kind === "engagement"} /></div>)}
      </fieldset>
      {mutation.error && <p role="alert" className="flex items-start gap-2 rounded-xl border border-destructive p-4 text-base leading-relaxed"><CircleAlert size={20} className="mt-1 shrink-0" aria-hidden="true" />{mutation.error.message}</p>}
      <p className="text-base leading-relaxed">Os dados ficam salvos na sua conta. Confira antes de enviar: este cadastro adiciona registros, sem substituir os existentes.</p>
      <button type="submit" disabled={mutation.isPending || missingPeriod} className="sofia-primary w-full sm:w-auto"><Save size={20} aria-hidden="true" />{mutation.isPending ? "Salvando…" : kind === "student" ? "Cadastrar aluno e período" : "Salvar registro"}</button>
    </form></FormProvider>
  </section>;
}
