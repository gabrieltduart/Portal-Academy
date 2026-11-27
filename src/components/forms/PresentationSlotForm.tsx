import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { usePresentation } from "@/hooks/usePresentation";
import { presentationSlotSchema, type PresentationSlotValues } from "@/lib/presentationSchemas";
import AuthInput from "@/components/forms/AuthInput";
import type { SupportKind } from "@/types/support";

interface Props { kind: SupportKind }
export default function PresentationSlotForm({ kind }: Props) {
  const { state, setState } = usePresentation();
  const form = useForm<PresentationSlotValues>({ resolver: zodResolver(presentationSlotSchema), defaultValues: { kind, start: "", format: "online" } });
  const submit = (values: PresentationSlotValues) => {
    const startsAt = new Date(values.start).toISOString();
    if (state.slots.some(slot => slot.kind === kind && Math.abs(new Date(slot.startsAt).getTime() - new Date(startsAt).getTime()) < 1800000)) { form.setError("start", { message: "Há outro horário de 30 minutos nesse intervalo." }); return; }
    const id = crypto.randomUUID();
    setState(previous => previous.slots.some(slot => slot.kind === kind && Math.abs(new Date(slot.startsAt).getTime() - new Date(startsAt).getTime()) < 1800000) ? previous : { ...previous, slots: [...previous.slots, { id, kind, startsAt, format: values.format }].sort((a, b) => a.startsAt.localeCompare(b.startsAt)) });
    form.reset({ kind, start: "", format: "online" }); toast.success("Horário fictício disponível no painel da família.");
  };
  return <section className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6"><h3 className="font-heading text-xl font-semibold">Publicar horário de exemplo</h3><p className="text-base leading-relaxed">Duração simulada de 30 minutos. Data e hora no fuso do navegador.</p><form onSubmit={form.handleSubmit(submit)} noValidate className="space-y-4">
    <AuthInput {...form.register("start")} id="presentation-publish-start" type="datetime-local" label="Data e hora de teste" error={form.formState.errors.start?.message} />
    <div className="space-y-2"><label htmlFor="presentation-publish-format" className="block text-base font-semibold">Modalidade</label><select {...form.register("format")} id="presentation-publish-format" className="min-h-12 w-full rounded-xl border border-input bg-background p-3 text-base focus-visible:ring-2 focus-visible:ring-ring"><option value="online">Online</option><option value="presencial">Presencial</option></select></div>
    <button type="submit" className="sofia-secondary w-full">Publicar na agenda de demonstração</button>
  </form></section>;
}
