import { lazy, Suspense, useCallback, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import PedagogyOverview from "@/components/features/PedagogyOverview";
import PedagogyResources from "@/components/features/PedagogyResources";
import SupportErrorBoundary from "@/components/features/SupportErrorBoundary";
import type { PedagogyDialogState } from "@/types/pedagogy";

const PedagogyAppointmentDialog = lazy(() => import("@/components/features/PedagogyAppointmentDialog"));
const PedagogyUpcomingAppointments = lazy(() => import("@/components/features/PedagogyUpcomingAppointments"));
const PedagogyDemoAppointments = lazy(() => import("@/components/features/PedagogyDemoAppointments"));
interface Props { demo?: boolean }
export default function PedagogyWorkspace({ demo = false }: Props) {
  const { user, recovering } = useAuth();
  const [action, setAction] = useState<PedagogyDialogState | null>(null);
  const open = useCallback((next: PedagogyDialogState) => setAction(next), []);
  const close = useCallback(() => setAction(null), []);
  if (!demo && (!user || recovering)) return <p role="status" className="school-card text-base">Entre na sua conta para acessar os canais de apoio.</p>;
  return <div id="pedagogy-module" className="escolaai space-y-6 text-foreground">
    <PedagogyOverview demo={demo} onSchedule={kind => open({ mode: "booking", kind })} />
    <PedagogyResources demo={demo} onOpen={open} />
    <SupportErrorBoundary><Suspense fallback={<p role="status" className="school-card text-base">Carregando sua agenda de apoio…</p>}>{demo ? <PedagogyDemoAppointments /> : <PedagogyUpcomingAppointments />}</Suspense></SupportErrorBoundary>
    <p className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 text-base leading-relaxed text-muted-foreground"><ShieldCheck size={22} className="mt-1 shrink-0 text-primary" aria-hidden="true" /><span>Conversas administrativas são individuais e não são enviadas à Sofia. O acesso às fichas de saúde exige autorização independente. Este canal não atende emergências; em risco imediato, procure os serviços locais de emergência.</span></p>
    {action && <Suspense fallback={<p role="status" className="school-card text-base">Abrindo o núcleo de apoio…</p>}><PedagogyAppointmentDialog key={`${action.mode}-${action.kind}`} action={action} demo={demo} onClose={close} /></Suspense>}
  </div>;
}
