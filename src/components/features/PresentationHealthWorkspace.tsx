import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { usePresentation } from "@/hooks/usePresentation";
import { healthFormSchema, normalizeHealthForm } from "@/lib/healthSchemas";
import { PRESENTATION_HEALTH } from "@/constants/presentation";
import HealthSheetFields from "@/components/forms/HealthSheetFields";
import type { HealthFormValues } from "@/types/health";

export default function PresentationHealthWorkspace() {
  const { state, setState, markChecked } = usePresentation();
  const form = useForm<HealthFormValues>({ resolver: zodResolver(healthFormSchema), defaultValues: state.health || PRESENTATION_HEALTH });
  const save = (values: HealthFormValues) => {
    setState(previous => ({ ...previous, health: normalizeHealthForm(values), healthSavedAt: new Date().toLocaleString("pt-BR") }));
    form.reset(normalizeHealthForm(values)); markChecked("health");
    toast.success("Ficha fictícia guardada apenas na memória desta apresentação.");
  };
  return <div className="space-y-6">
    <section className="space-y-3 rounded-3xl border border-border bg-accent p-6 sm:p-8"><p className="text-base font-semibold">Ficha interativa de demonstração · Alex, aluno fictício</p><h2 className="font-heading text-2xl font-bold">Saúde e suporte escolar</h2><p className="max-w-3xl text-base leading-relaxed">Teste os campos, as opções condicionais e a validação das autorizações usando apenas dados inventados. Nada será salvo no banco, enviado à Sofia ou compartilhado com uma equipe real.</p><p role="status" className="text-base font-semibold">{state.healthSavedAt ? `Exemplo salvo nesta sessão: ${state.healthSavedAt}` : "Nenhuma ficha de exemplo salva nesta sessão."}</p></section>
    <button type="button" className="sofia-secondary" onClick={() => form.reset({ ...PRESENTATION_HEALTH, conditions: ["other"], otherCondition: "Condição fictícia para testar o campo", allergies: "yes", allergyDetails: "Restrição alimentar inventada para demonstração", resources: ["reading"] })}>Preencher com um exemplo fictício</button>
    <FormProvider {...form}><form onSubmit={form.handleSubmit(save, () => toast.error("Revise os campos indicados antes de salvar o exemplo."))} noValidate className="space-y-6">
      <HealthSheetFields demonstration />
      <button type="submit" className="sofia-primary w-full sm:w-auto">Salvar ficha de exemplo</button>
      <p role="status" className="text-base leading-relaxed">{form.formState.isDirty ? "Alterações de teste não salvas. Salve antes de trocar de aba." : "A ficha de exemplo permanece apenas nesta sessão; sair, recarregar ou reiniciar descarta o teste."}</p>
    </form></FormProvider>
  </div>;
}
