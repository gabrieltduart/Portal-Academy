import { useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { healthFormSchema, HEALTH_FORM_DEFAULTS } from "@/lib/healthSchemas";
import { useHealthSave } from "@/hooks/useHealthSave";
import { supportDate } from "@/lib/supportFormatting";
import type { HealthSheet, HealthFormValues } from "@/types/health";
import type { StudentChoice } from "@/types/sofia";
import HealthSheetFields from "@/components/forms/HealthSheetFields";

interface Props { student: StudentChoice; sheet: HealthSheet | null }
export default function HealthSheetForm({ student, sheet }: Props) {
  const form = useForm<HealthFormValues>({ resolver: zodResolver(healthFormSchema), defaultValues: sheet?.form_data || HEALTH_FORM_DEFAULTS });
  const save = useHealthSave(student.id, sheet?.updated_at);
  const dirty = form.formState.isDirty;
  useEffect(() => {
    if (!dirty) return;
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warnBeforeLeaving);
    return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
  }, [dirty]);
  return <FormProvider {...form}>
    <form onSubmit={form.handleSubmit(values => save.mutate(values))} noValidate className="space-y-6">
      <section className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <h2 className="font-heading text-xl font-semibold">Ficha de {student.name}</h2>
        <p className="mt-2 text-base leading-relaxed">{sheet ? `Última atualização: ${supportDate(sheet.updated_at)}. Compartilhamento com equipe ${sheet.share_with_staff ? "autorizado" : "desativado"}.` : "Ainda não preenchida. Você pode deixar esta etapa para depois."}</p>
      </section>
      <fieldset disabled={save.isPending} className="space-y-6 disabled:opacity-60">
        <HealthSheetFields />
        <button type="submit" disabled={save.isPending} className="sofia-primary w-full sm:w-auto"><Save size={20} aria-hidden="true" />{save.isPending ? "Salvando informações…" : "Salvar informações de saúde"}</button>
      </fieldset>
      <p role="status" className="text-base leading-relaxed">{save.isPending ? "Aguarde a confirmação antes de sair desta aba." : form.formState.isDirty ? "Há alterações não salvas. Use o botão acima para guardar suas informações." : "Os dados desta ficha não são guardados no armazenamento local do navegador."}</p>
    </form>
  </FormProvider>;
}
