import { toast } from "sonner";
import { usePresentation } from "@/hooks/usePresentation";
import { presentationDate as supportDate } from "@/lib/presentationFormatting";
import type { AppointmentStatus, SupportKind } from "@/types/support";

interface Props { kind: SupportKind; staff?: boolean }
export default function PresentationAppointments({ kind, staff = false }: Props) {
  const { state, setState, markChecked } = usePresentation();
  const appointments = state.appointments.filter(item => item.slot.kind === kind);
  const change = (id: string, status: AppointmentStatus) => {
    setState(previous => ({ ...previous, appointments: previous.appointments.map(item => item.id === id ? { ...item, status } : item) }));
    if (staff) markChecked("support-inbox");
    toast.success(`Situação simulada: ${status}. Nenhuma notificação externa foi enviada.`);
  };
  return <section className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6">
    <h3 className="font-heading text-xl font-semibold">{staff ? "Pedidos recebidos · simulação" : "Meus pedidos de exemplo"}</h3>
    {!appointments.length && <p className="text-base leading-relaxed">Solicite um horário para testar o histórico e a confirmação.</p>}
    <div className="space-y-3">{appointments.map(item => <article key={item.id} className="space-y-3 rounded-xl border border-border p-4">
      <p className="text-lg font-semibold">{item.subject}</p><p className="text-base">{supportDate(item.slot.startsAt)} · {item.slot.format}</p><p role="status" className="text-base font-semibold">Situação simulada: {item.status}</p>
      <div className="flex flex-wrap gap-2">{staff && item.status === "solicitado" && <><button type="button" className="sofia-secondary" onClick={() => change(item.id, "confirmado")}>Confirmar pedido</button><button type="button" className="sofia-secondary" onClick={() => change(item.id, "recusado")}>Recusar pedido</button></>}
        {staff && item.status === "confirmado" && <button type="button" className="sofia-secondary" onClick={() => change(item.id, "realizado")}>Simular atendimento realizado</button>}
        {["solicitado", "confirmado"].includes(item.status) && <button type="button" className="sofia-secondary" onClick={() => change(item.id, "cancelado")}>Cancelar pedido de teste</button>}
      </div>
    </article>)}</div>
  </section>;
}
