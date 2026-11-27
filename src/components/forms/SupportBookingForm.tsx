import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CalendarDays } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { getAvailableSupportSlots, requestSupportAppointment } from "@/lib/supportApi";
import { bookingSchema, type BookingValues } from "@/lib/supportSchemas";
import { supportDate, supportTime } from "@/lib/supportFormatting";
import AuthInput from "@/components/forms/AuthInput";
import SupportFieldError from "@/components/forms/SupportFieldError";
import SupportAcknowledgment from "@/components/forms/SupportAcknowledgment";
import SupportLoadState from "@/components/features/SupportLoadState";
import SupportBookingReceipt from "@/components/features/SupportBookingReceipt";
import SupportSchedulingHelp from "@/components/features/SupportSchedulingHelp";
import type { SupportContact, SupportSlot } from "@/types/support";

interface Props { contact: SupportContact; onMessage: () => void }
export default function SupportBookingForm({ contact, onMessage }: Props) {
  const { user, recovering } = useAuth();
  const client = useQueryClient();
  const [bookedSlot, setBookedSlot] = useState<SupportSlot | null>(null);
  const slots = useQuery({ queryKey: ["support", "slots", user?.id, contact.id], queryFn: () => getAvailableSupportSlots(contact.id), enabled: !!user && !recovering, retry: false, refetchInterval: 30000 });
  const form = useForm<BookingValues>({ resolver: zodResolver(bookingSchema), defaultValues: { slotId: "", subject: "", acknowledged: false } });
  const request = useMutation({ mutationFn: requestSupportAppointment,
    onSuccess: (_id, values) => { setBookedSlot(slots.data?.find(slot => slot.id === values.slotId) || null); form.reset(); void client.invalidateQueries({ queryKey: ["support"] }); toast.success("Solicitação enviada. Aguarde a confirmação do profissional ou da escola."); },
    onError: (error: Error) => { toast.error(error.message); void slots.refetch(); },
  });
  useEffect(() => { if (slots.error) toast.error(slots.error.message); }, [slots.error]);
  const available = !!slots.data?.length && !slots.error && contact.active && contact.verified;
  const errors = form.formState.errors;
  return <div className="space-y-4">
    <h3 className="flex items-center gap-2 text-lg font-semibold"><CalendarDays size={22} aria-hidden="true" />{contact.role === "psychologist" ? "Solicitar atendimento" : "Solicitar reunião"}</h3>
    <p className="text-base leading-relaxed">Escolha um horário publicado. O pedido reserva o horário para avaliação, mas não confirma o encontro. Horário de Brasília.</p>
    {bookedSlot && <SupportBookingReceipt contact={contact} slot={bookedSlot} />}
    <SupportLoadState loading={slots.isLoading} error={slots.error} onRetry={() => { void slots.refetch(); }} />
    {!slots.isLoading && !slots.error && !slots.data?.length && <div className="space-y-3 rounded-xl bg-muted p-4"><p className="text-base leading-relaxed">Não há horários disponíveis neste canal. Envie uma mensagem para combinar a agenda; não é possível reservar horários fictícios.</p><button type="button" className="sofia-secondary" onClick={onMessage}>Conversar sobre um horário</button></div>}
    {!slots.isLoading && !slots.error && !slots.data?.length && <SupportSchedulingHelp psychology={contact.role === "psychologist"} />}
    <form onSubmit={form.handleSubmit(values => request.mutate(values))} noValidate>
      <fieldset disabled={request.isPending || !available} className="space-y-4 disabled:opacity-60">
        <div className="space-y-2"><label htmlFor="support-slot" className="block text-base font-semibold">Horário disponível</label>
          <select {...form.register("slotId")} id="support-slot" aria-invalid={!!errors.slotId} aria-describedby={errors.slotId ? "support-slot-error" : undefined} className="min-h-12 w-full rounded-xl border border-input bg-background p-3 text-base focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed">
            <option value="">Selecione um horário</option>{slots.data?.map(slot => <option key={slot.id} value={slot.id}>{supportDate(slot.starts_at)} até {supportTime(slot.ends_at)} · {slot.format === "online" ? "Online" : "Presencial"} · {slot.location}</option>)}
          </select><SupportFieldError id="support-slot-error" message={errors.slotId?.message} />
        </div>
        <AuthInput {...form.register("subject")} id="support-subject" label="Assunto do pedido" placeholder={contact.role === "psychologist" ? "Ex.: agendamento de uma primeira conversa" : "Ex.: acompanhamento das atividades escolares"} maxLength={150} error={errors.subject?.message} />
        <SupportAcknowledgment id="support-booking-ack" registration={form.register("acknowledged")} error={errors.acknowledged?.message} />
        <button type="submit" className="sofia-primary w-full" disabled={request.isPending || !available}>{request.isPending ? "Enviando pedido…" : "Solicitar horário"}</button>
      </fieldset>
    </form>
  </div>;
}
