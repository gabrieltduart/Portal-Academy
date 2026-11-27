import { useState } from "react";
import { Clock3, CheckCircle2 } from "lucide-react";
import { supportDate, supportTime, APPOINTMENT_STATUS_LABELS } from "@/lib/supportFormatting";
import type { SupportAppointment, AppointmentStatus } from "@/types/support";

interface Props { appointment: SupportAppointment; staff?: boolean; busy: boolean; onChange: (id: string, status: AppointmentStatus) => void }
export default function SupportAppointmentCard({ appointment: item, staff, busy, onChange }: Props) {
  const [pending, setPending] = useState<AppointmentStatus | null>(null);
  const active = item.status === "solicitado" || item.status === "confirmado";
  const started = !!item.slot && new Date(item.slot.starts_at).getTime() <= Date.now();
  const actions: { label: string; status: AppointmentStatus }[] = !active ? [] : !staff ? [{ label: "Cancelar pedido", status: "cancelado" }]
    : item.status === "solicitado" ? [{ label: "Confirmar horário", status: "confirmado" }, { label: "Recusar pedido", status: "recusado" }]
    : [{ label: "Cancelar encontro", status: "cancelado" }, ...(started ? [{ label: "Marcar como realizado", status: "realizado" as const }] : [])];
  return <article className="space-y-3 rounded-2xl border border-border bg-background p-4 sm:p-5">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <h3 className="break-words text-lg font-semibold">{staff && item.parent_name ? `${item.parent_name} · ` : ""}{item.subject}</h3>
      <p className="flex items-center gap-2 rounded-xl bg-accent p-2 text-base font-medium">{item.status === "confirmado" ? <CheckCircle2 size={20} aria-hidden="true" /> : <Clock3 size={20} aria-hidden="true" />}{APPOINTMENT_STATUS_LABELS[item.status]}</p>
    </div>
    <p className="text-base">{item.contact ? `${item.contact.display_name} · ${item.contact.school_name}` : "Canal desativado ou indisponível"}</p>
    {item.slot ? <><p className="text-base font-semibold">{supportDate(item.slot.starts_at)} até {supportTime(item.slot.ends_at)} · Brasília</p><p className="break-words text-base leading-relaxed">{item.slot.format === "online" ? "Online" : "Presencial"} · {item.slot.location}</p></> : <p className="text-base">Os detalhes deste horário não estão disponíveis no canal.</p>}
    {item.status === "solicitado" && <p className="text-base leading-relaxed">A solicitação foi enviada, mas o encontro ainda não está confirmado. Aguarde a resposta da pessoa responsável.</p>}
    {pending ? <div className="space-y-3 rounded-xl bg-muted p-3"><p className="text-base">Confirmar a alteração para “{APPOINTMENT_STATUS_LABELS[pending]}”?</p><div className="flex flex-wrap gap-3"><button type="button" className="sofia-secondary" disabled={busy} onClick={() => { onChange(item.id, pending); setPending(null); }}>Confirmar alteração</button><button type="button" className="sofia-secondary" disabled={busy} onClick={() => setPending(null)}>Voltar</button></div></div>
      : <div className="flex flex-wrap gap-3">{actions.map(action => <button key={action.status} type="button" className="sofia-secondary" disabled={busy} onClick={() => setPending(action.status)}>{action.label}</button>)}</div>}
  </article>;
}
