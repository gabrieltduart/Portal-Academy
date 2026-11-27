import { CalendarCheck, ShieldCheck } from "lucide-react";
import { supportDate } from "@/lib/supportFormatting";
import type { SupportContact, SupportSlot } from "@/types/support";

interface Props { contact: SupportContact; slot: SupportSlot }
export default function SupportBookingReceipt({ contact, slot }: Props) {
  return <section role="status" aria-live="polite" className="space-y-4 rounded-xl border border-primary/30 bg-accent p-5">
    <h3 className="flex items-start gap-2 text-lg font-semibold"><CalendarCheck size={24} className="shrink-0 text-primary" aria-hidden="true" />Solicitação registrada</h3>
    <dl className="space-y-2 text-base"><div><dt className="font-semibold">Profissional</dt><dd>{contact.display_name} · {contact.school_name}</dd></div><div><dt className="font-semibold">Horário de Brasília</dt><dd>{supportDate(slot.starts_at)}</dd></div><div><dt className="font-semibold">Modalidade e local</dt><dd>{slot.format === "online" ? "Online" : "Presencial"} · {slot.location}</dd></div></dl>
    <p className="flex items-start gap-2 text-base leading-relaxed"><ShieldCheck size={20} className="mt-1 shrink-0 text-primary" aria-hidden="true" />Pedido enviado para confirmação. Confira o status atualizado em Minhas solicitações; o envio do pedido não confirma o atendimento.</p>
  </section>;
}
