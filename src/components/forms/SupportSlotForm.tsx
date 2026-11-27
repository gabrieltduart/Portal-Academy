import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { CalendarPlus } from "lucide-react";
import { publishSupportSlot } from "@/lib/supportApi";
import { publishSlotSchema, type PublishSlotValues } from "@/lib/supportSchemas";
import AuthInput from "@/components/forms/AuthInput";
import type { SupportContact } from "@/types/support";

interface Props { contact: SupportContact }
export default function SupportSlotForm({ contact }: Props) {
  const client = useQueryClient();
  const form = useForm<PublishSlotValues>({ resolver: zodResolver(publishSlotSchema), defaultValues: { start: "", end: "", format: "online", location: "" } });
  const publish = useMutation({ mutationFn: (values: PublishSlotValues) => publishSupportSlot(contact.id, values),
    onSuccess: () => { form.reset(); void client.invalidateQueries({ queryKey: ["support"] }); toast.success("Horário publicado na agenda dos responsáveis."); },
    onError: (error: Error) => toast.error(error.message),
  });
  const errors = form.formState.errors;
  const disabled = publish.isPending || !contact.active || !contact.verified;
  return <section className="space-y-4 rounded-3xl border border-border bg-card p-4 sm:p-6">
    <h2 className="flex items-center gap-2 font-heading text-xl font-semibold"><CalendarPlus size={22} aria-hidden="true" />Publicar horário disponível</h2>
    <p className="text-base leading-relaxed">Datas e horas no fuso de Brasília. Informe um local de recepção ou instrução administrativa, sem compartilhar links privados de consulta.</p>
    {!contact.active || !contact.verified ? <p className="rounded-xl bg-muted p-4 text-base">Sua conta precisa ser verificada e ativada pela escola antes de publicar horários.</p> : null}
    <form onSubmit={form.handleSubmit(values => publish.mutate(values))} noValidate>
      <fieldset disabled={disabled} className="space-y-4 disabled:opacity-60">
        <AuthInput {...form.register("start")} id="support-slot-start" type="datetime-local" label="Início · horário de Brasília" error={errors.start?.message} />
        <AuthInput {...form.register("end")} id="support-slot-end" type="datetime-local" label="Término · horário de Brasília" error={errors.end?.message} />
        <div className="space-y-2"><label htmlFor="support-slot-format" className="block text-base font-semibold">Modalidade</label><select {...form.register("format")} id="support-slot-format" className="min-h-12 w-full rounded-xl border border-input bg-background p-3 text-base focus-visible:ring-2 focus-visible:ring-ring"><option value="online">Online</option><option value="presencial">Presencial</option></select></div>
        <AuthInput {...form.register("location")} id="support-slot-location" label="Local ou instrução para acesso" maxLength={300} placeholder="Ex.: recepção da escola; acesso combinado por mensagem" error={errors.location?.message} />
        <button type="submit" className="sofia-primary w-full" disabled={disabled}>{publish.isPending ? "Publicando…" : "Publicar horário"}</button>
      </fieldset>
    </form>
  </section>;
}
