import { lazy, Suspense } from "react";
import AcademicJourneyView from "@/components/features/AcademicJourneyView";
import type { SofiaContext } from "@/types/sofia";

const PedagogyWorkspace = lazy(() => import("@/components/features/PedagogyWorkspace"));
const PresentationSofiaWorkspace = lazy(() => import("@/components/features/PresentationSofiaWorkspace"));
const PresentationHealthWorkspace = lazy(() => import("@/components/features/PresentationHealthWorkspace"));
const PresentationSupportWorkspace = lazy(() => import("@/components/features/PresentationSupportWorkspace"));
const PresentationStaffWorkspace = lazy(() => import("@/components/features/PresentationStaffWorkspace"));
const PresentationSemesterNotices = lazy(() => import("@/components/features/PresentationSemesterNotices"));
const PresentationStaffHealth = lazy(() => import("@/components/features/PresentationStaffHealth"));
interface Props { tab: string; context: SofiaContext }
export default function PresentationView({ tab, context }: Props) {
  return <Suspense fallback={<p role="status" className="rounded-2xl bg-card p-6 text-base">Carregando a aba de demonstração…</p>}>
    {tab === "pedagogy" ? <PedagogyWorkspace demo /> : tab === "sofia" ? <PresentationSofiaWorkspace context={context} /> : tab === "health" ? <PresentationHealthWorkspace /> : tab === "psychology" || tab === "school-contact" ? <PresentationSupportWorkspace key={tab} kind={tab === "psychology" ? "psychology" : "school"} /> : tab === "support-inbox" ? <PresentationStaffWorkspace /> : tab === "staff-health" ? <PresentationStaffHealth /> : tab === "semester-notices" ? <PresentationSemesterNotices /> : <AcademicJourneyView context={context} view={tab} />}
  </Suspense>;
}
