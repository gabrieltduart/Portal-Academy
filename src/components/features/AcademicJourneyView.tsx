import { CalendarRange } from "lucide-react";
import type { SofiaContext } from "@/types/sofia";
import SofiaMetrics from "@/components/features/SofiaMetrics";
import SofiaSubjects from "@/components/features/SofiaSubjects";
import SofiaAgenda from "@/components/features/SofiaAgenda";
import SofiaAttendance from "@/components/features/SofiaAttendance";
import AcademicOverviewLinks from "@/components/features/AcademicOverviewLinks";

interface Props { context: SofiaContext; view: string }
export default function AcademicJourneyView({ context, view }: Props) {
  return <div className="space-y-6 text-foreground">
    <section className="space-y-3 rounded-3xl border border-border bg-accent p-4 shadow-card sm:p-6">
      <p className="flex items-center gap-2 text-base font-medium"><CalendarRange size={20} aria-hidden="true" />{context.source === "demonstration" ? "Exemplos acadêmicos fictícios" : context.recordOrigin === "guardian" ? "Registros pessoais do período" : "Registros escolares do período"}</p>
      <h2 className="font-heading text-2xl font-semibold">{context.period}</h2>
      <p className="text-base leading-relaxed">{context.coverageNote}</p>
    </section>
    {view === "dashboard" ? <>
      <SofiaMetrics context={context} />
      <AcademicOverviewLinks context={context} />
    </> : view === "attendance" ? <SofiaAttendance context={context} /> : view === "tasks" ? <SofiaAgenda context={context} /> : <SofiaSubjects context={context} />}
  </div>;
}
