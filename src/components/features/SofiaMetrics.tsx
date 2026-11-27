import { TrendingUp, CalendarCheck, ClipboardCheck, Hand, type LucideIcon } from "lucide-react";
import type { SofiaContext } from "@/types/sofia";
import { journeyMetrics, formatScore } from "@/lib/journeyMetrics";

interface Metric { label: string; value: string; detail: string; Icon: LucideIcon }
export default function SofiaMetrics({ context }: { context: SofiaContext }) {
  const metrics = journeyMetrics(context);
  const items: Metric[] = [
    { label: context.source === "demonstration" ? "Média das notas fictícias" : context.recordOrigin === "guardian" ? "Média das notas cadastradas" : "Média geral", value: formatScore(context.student.overallAverage, " / 10"), detail: context.source === "demonstration" ? "Média simples dos exemplos, sem pesos" : context.recordOrigin === "guardian" ? "Média simples, sem pesos; não oficial" : "Média registrada pela escola", Icon: TrendingUp },
    { label: "Frequência / presença", value: formatScore(context.student.attendance, "%"), detail: context.source === "demonstration" ? "Somente aulas fictícias de exemplo" : context.recordOrigin === "guardian" ? "Somente aulas cadastradas; cobertura parcial" : "Percentual geral registrado", Icon: CalendarCheck },
    { label: "Entregas no prazo", value: formatScore(metrics.onTime, "%"), detail: metrics.onTime === null ? "Faltam prazos vencidos ou datas de entrega" : `${metrics.onTimeCount} de ${metrics.dueCount} atividades vencidas`, Icon: ClipboardCheck },
    { label: "Engajamento em sala", value: formatScore(metrics.engagement, " / 100"), detail: metrics.engagement === null ? "Sem avaliações numéricas de participação" : `Média de ${metrics.engagementCount} registros`, Icon: Hand },
  ];
  return <section aria-label="Indicadores do período" className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
    <dl className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 xl:grid-cols-4">{items.map(({ label, value, detail, Icon }, i) => <div key={label} className={`space-y-2 p-4 sm:p-5 ${i === 0 ? "bg-accent" : ""}`}>
      <dt className="flex items-center gap-2 text-base font-medium"><Icon size={20} aria-hidden="true" />{label}</dt>
      <dd className="font-heading text-2xl font-bold">{value}</dd>
      <dd className="text-base leading-relaxed">{detail}</dd>
    </div>)}</dl>
  </section>;
}
