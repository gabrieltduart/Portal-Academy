import { lazy, Suspense } from "react";
import { useSupportAccess } from "@/hooks/useSupportAccess";
import { useHealthAccess } from "@/hooks/useHealthAccess";
import type { useParentJourney } from "@/hooks/useParentJourney";
import AcademicJourneyView from "@/components/features/AcademicJourneyView";
import JourneyEmptyState from "@/components/features/JourneyEmptyState";
import RealDataReadiness from "@/components/features/RealDataReadiness";
import SofiaPanel from "@/components/features/SofiaPanel";
import SofiaGeneralChat from "@/components/features/SofiaGeneralChat";
import SofiaErrorBoundary from "@/components/features/SofiaErrorBoundary";
import HealthErrorBoundary from "@/components/features/HealthErrorBoundary";
import SupportErrorBoundary from "@/components/features/SupportErrorBoundary";
import PresentationErrorBoundary from "@/components/features/PresentationErrorBoundary";
import PresentationView from "@/components/features/PresentationView";
import SemesterNoticesUnavailable from "@/components/features/SemesterNoticesUnavailable";

const PedagogyWorkspace = lazy(() => import("@/components/features/PedagogyWorkspace"));
const HealthWorkspace = lazy(() => import("@/components/features/HealthWorkspace"));
const HealthStaffWorkspace = lazy(() => import("@/components/features/HealthStaffWorkspace"));
const SupportWorkspace = lazy(() => import("@/components/features/SupportWorkspace"));
const SupportStaffWorkspace = lazy(() => import("@/components/features/SupportStaffWorkspace"));
interface Props { journey: ReturnType<typeof useParentJourney> }
export default function ParentWorkspace({ journey }: Props) {
  const supportAccess = useSupportAccess(!journey.presentation && journey.tab === "support-inbox");
  const healthAccess = useHealthAccess(!journey.presentation && journey.tab === "staff-health");
  const empty = <JourneyEmptyState loading={journey.loading} error={journey.error} hasStudent={!!journey.selected} onRetry={journey.retry} />;
  if (journey.presentation && journey.context) return <PresentationErrorBoundary key={journey.tab}><PresentationView tab={journey.tab} context={journey.context} /></PresentationErrorBoundary>;
  if (journey.tab === "semester-notices") return <SemesterNoticesUnavailable />;
  const fallback = <p role="status" className="rounded-2xl bg-card p-6 text-base">Carregando esta aba…</p>;
  if (journey.tab === "pedagogy") return <SupportErrorBoundary><Suspense fallback={fallback}><PedagogyWorkspace demo={journey.presentation} /></Suspense></SupportErrorBoundary>;
  if (journey.tab === "health") return <HealthErrorBoundary><Suspense fallback={fallback}><HealthWorkspace studentId={journey.selected?.id} onStudentChange={id => journey.update("student", id)} /></Suspense></HealthErrorBoundary>;
  if (["support-inbox", "staff-health"].includes(journey.tab)) {
    const access = journey.tab === "staff-health" ? healthAccess : supportAccess;
    if (access.isLoading) return fallback;
    if (access.error) return <section role="alert" className="space-y-4 rounded-2xl border border-border bg-card p-6"><p className="text-base">Não foi possível verificar a autorização desta área.</p><button type="button" className="sofia-secondary" onClick={() => { void access.refetch(); }}>Tentar novamente</button></section>;
    if (!access.isStaff) return <p role="status" className="rounded-2xl border border-border bg-card p-6 text-base leading-relaxed">Área restrita às contas autorizadas pela escola. Permissões de comunicação e de saúde são independentes; uma não concede acesso à outra.</p>;
    return journey.tab === "staff-health" ? <HealthErrorBoundary><Suspense fallback={fallback}><HealthStaffWorkspace /></Suspense></HealthErrorBoundary> : <SupportErrorBoundary><Suspense fallback={fallback}><SupportStaffWorkspace /></Suspense></SupportErrorBoundary>;
  }
  if (["psychology", "school-contact"].includes(journey.tab)) return <SupportErrorBoundary><Suspense fallback={fallback}><SupportWorkspace key={journey.tab} kind={journey.tab === "psychology" ? "psychology" : "school"} /></Suspense></SupportErrorBoundary>;
  if (journey.tab === "sofia") return <SofiaErrorBoundary key={`${journey.selected?.id || "none"}-${journey.period?.id || "none"}`}>
    {journey.student && journey.context?.source === "real" && journey.period && !journey.error ? <SofiaPanel student={journey.student} context={journey.context} periodId={journey.period.id} /> : <SofiaGeneralChat>{empty}</SofiaGeneralChat>}
  </SofiaErrorBoundary>;
  if (journey.context && !journey.error) return <AcademicJourneyView context={journey.context} view={journey.tab} />;
  if (journey.tab === "dashboard" && !journey.loading && !journey.error) return <RealDataReadiness hasStudent={!!journey.selected} onRetry={journey.retry} />;
  return empty;
}
