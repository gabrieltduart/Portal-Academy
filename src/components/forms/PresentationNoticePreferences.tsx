import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { usePresentation } from "@/hooks/usePresentation";
import { presentationPreferencesSchema, type PresentationPreferencesValues } from "@/lib/presentationSchemas";
import SupportFieldError from "@/components/forms/SupportFieldError";

export default function PresentationNoticePreferences() {
  const { state, setState } = usePresentation();
  const form = useForm<PresentationPreferencesValues>({ resolver: zodResolver(presentationPreferencesSchema), defaultValues: state.preferences });
  return <section className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6"><h3 className="font-heading text-xl font-semibold">Preferências de aviso · teste</h3><p className="text-base leading-relaxed">Escolha os canais e confirme a simulação antes de gerar o fechamento semestral. Os destinos são fictícios e não podem receber mensagens.</p>
    <form noValidate onSubmit={form.handleSubmit(values => { setState(previous => ({ ...previous, preferences: values })); form.reset(values); toast.success("Preferências de teste aplicadas. Agora simule o fechamento."); })} className="space-y-4">
      <fieldset className="space-y-3"><legend className="mb-2 text-base font-semibold">Canais para a demonstração</legend>{[{ name: "email" as const, label: "E-mail · responsavel@example.invalid" }, { name: "whatsapp" as const, label: "WhatsApp · destino fictício, sem número real" }].map(option => <label key={option.name} className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border border-border bg-background p-3 text-base leading-relaxed"><input {...form.register(option.name)} type="checkbox" className="mt-1 h-5 w-5 accent-current focus-visible:ring-2 focus-visible:ring-ring" />{option.label}</label>)}</fieldset>
      <SupportFieldError message={form.formState.errors.email?.message} id="presentation-notices-email-error" />
      <label className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl bg-muted p-3 text-base leading-relaxed"><input {...form.register("consent")} type="checkbox" aria-invalid={!!form.formState.errors.consent} aria-describedby="presentation-notices-consent-error" className="mt-1 h-5 w-5 accent-current focus-visible:ring-2 focus-visible:ring-ring" />Entendo que estes avisos são apenas exemplos, sem envio por e-mail ou WhatsApp.</label>
      <SupportFieldError message={form.formState.errors.consent?.message} id="presentation-notices-consent-error" />
      <button type="submit" className="sofia-secondary w-full">Aplicar preferências de teste</button><p className="text-base">{form.formState.isDirty ? "Alterações não aplicadas: use o botão acima antes de simular." : "Preferências aplicadas nesta sessão."}</p>
    </form>
  </section>;
}
