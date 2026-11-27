import { CalendarDays } from "lucide-react";
import { useSupportAppointmentActions } from "@/hooks/useSupportAppointmentActions";
import SupportAppointmentCard from "@/components/features/SupportAppointmentCard";
import SupportLoadState from "@/components/features/SupportLoadState";
import type { SupportAppointment } from "@/types/support";

interface Props { appointments: SupportAppointment[]; staff?: boolean; loading?: boolean; error?: Error | null; onRetry: () => void }
export default function SupportAppointmentsList({ appointments, staff, loading, error, onRetry }: Props) {
  const action = useSupportAppointmentActions();
  return <section className="space-y-4 rounded-3xl border border-border bg-card p-4 sm:p-6">
    <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="flex items-center gap-2 font-heading text-xl font-semibold"><CalendarDays size={22} aria-hidden="true" />{staff ? "Pedidos recebidos" : "Minhas solicitações"}</h2><button type="button" className="sofia-secondary" disabled={loading} onClick={onRetry}>Atualizar pedidos</button></div>
    <p className="text-base leading-relaxed">{staff ? "Confirme ou recuse os pedidos recebidos. Apenas sua conta profissional pode administrar os encontros deste canal." : "Pedidos vinculados à sua conta, sem relação com as notas e o aluno fictícios. Confira a confirmação antes de comparecer."}</p>
    <SupportLoadState loading={loading} error={error} onRetry={onRetry} />
    {!loading && !error && !appointments.length && <p className="rounded-xl bg-background p-4 text-base leading-relaxed">{staff ? "Nenhum pedido recebido neste canal ainda." : "Você ainda não enviou solicitações neste serviço. Escolha um canal ativo e um horário publicado para começar."}</p>}
    {!error && <div className="space-y-4">{appointments.map(item => <SupportAppointmentCard key={item.id} appointment={item} staff={staff} busy={action.isPending} onChange={(id, status) => action.mutate({ id, status })} />)}</div>}
  </section>;
}
