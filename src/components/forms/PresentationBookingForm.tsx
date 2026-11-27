import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { usePresentation } from "@/hooks/usePresentation";
import { presentationBookingSchema, type PresentationBookingValues } from "@/lib/presentationSchemas";
import { presentationDate as supportDate } from "@/lib/presentationFormatting";
import AuthInput from "@/components/forms/AuthInput";
import SupportFieldError from "@/components/forms/SupportFieldError";
import type { SupportKind } from "@/types/support";

interface Props { kind: SupportKind }
export default function PresentationBookingForm({ kind }: Props) {
  const { state, setState, markChecked } = usePresentation();
  const form = useForm<PresentationBookingValues>({ resolver: zodResolver(presentationBookingSchema), defaultValues: { slotId: "", subject: "" } });
  const slots = state.slots.filter(slot => slot.kind === kind && !state.appointments.some(appointment => appointment.slot.id === slot.id && ["solicitado", "confirmado"].includes(appointment.status)));
  const submit = (values: PresentationBookingValues) => {
    const slot = slots.find(item => item.id === values.slotId);
    if (!slot) { form.setError("slotId", { message: "Esse horário já foi escolhido. Selecione outro." }); return; }
    const id = crypto.randomUUID();
    setState(previous => previous.appointments.some(item => item.slot.id === slot.id && ["solicitado", "confirmado"].includes(item.status)) ? previous : { ...previous, appointments: [{ id, slot, subject: values.subject, status: "solicitado" }, ...previous.appointments] });
    markChecked(kind === "psychology" ? "psychology" : "school-contact");
    form.reset(); toast.success("Pedido simulado. Confirme-o na aba Área da equipe.");
  };
  return <form onSubmit={form.handleSubmit(submit)} noValidate className="space-y-4">
    <h3 className="font-heading text-xl font-semibold">Escolha um horário de exemplo</h3>
    <p className="text-base leading-relaxed">Horários no fuso do seu navegador. A confirmação será simulada na Área da equipe; não é uma reserva real.</p>
    <div className="space-y-2"><label htmlFor={`presentation-slot-${kind}`} className="block text-base font-semibold">Horários disponíveis</label><select {...form.register("slotId")} id={`presentation-slot-${kind}`} aria-invalid={!!form.formState.errors.slotId} aria-describedby={`presentation-slot-error-${kind}`} className="min-h-12 w-full rounded-xl border border-input bg-background p-3 text-base focus-visible:ring-2 focus-visible:ring-ring"><option value="">Selecione um horário</option>{slots.map(slot => <option key={slot.id} value={slot.id}>{supportDate(slot.startsAt)} · {slot.format}</option>)}</select><SupportFieldError id={`presentation-slot-error-${kind}`} message={form.formState.errors.slotId?.message} /></div>
    {!slots.length && <p role="status" className="text-base">Todos os horários de exemplo estão reservados. Cancele um pedido ou publique outro na Área da equipe.</p>}
    <AuthInput {...form.register("subject")} id={`presentation-subject-${kind}`} label="Assunto de teste" maxLength={150} placeholder="Ex.: acompanhamento das tarefas" error={form.formState.errors.subject?.message} />
    <button type="submit" disabled={!slots.length} className="sofia-primary w-full">{kind === "psychology" ? "Simular pedido de atendimento" : "Simular pedido de reunião"}</button>
  </form>;
}
