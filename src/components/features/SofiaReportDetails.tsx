import { CheckCircle2, CircleAlert, Lightbulb, ChevronDown } from "lucide-react";
import type { SofiaReport } from "@/types";
import type { SofiaContext, SofiaStudent } from "@/types/sofia";

interface Props { report: SofiaReport; student: SofiaStudent; context: SofiaContext; generatedAt: string | null }
export default function SofiaReportDetails({ report }: Props) {
  const sections = [
    { title: "Pontos fortes", Icon: CheckCircle2, items: report.strengths },
    { title: "Pontos de atenção", Icon: CircleAlert, items: report.attentionPoints },
    { title: "Como apoiar em casa", Icon: Lightbulb, items: report.recommendations },
  ];
  return <details className="group border-y border-border bg-card">
    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-base font-semibold hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring sm:px-6">
      Pontos fortes, atenção e recomendações<ChevronDown size={20} aria-hidden="true" className="transition-transform duration-200 group-open:rotate-180" />
    </summary>
    <div className="space-y-5 px-4 pb-5 sm:px-6">{sections.map(({ title, Icon, items }) => <section key={title} className="space-y-2">
      <h3 className="flex items-center gap-2 text-lg font-semibold"><Icon size={20} aria-hidden="true" />{title}</h3>
      <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed">{items.length ? items.map(item => <li key={item}>{item}</li>) : <li>Sem evidências registradas suficientes.</li>}</ul>
    </section>)}</div>
  </details>;
}
