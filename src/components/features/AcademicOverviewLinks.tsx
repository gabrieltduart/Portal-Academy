import { ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { journeyMetrics } from "@/lib/journeyMetrics";
import { parentTabHref } from "@/lib/parentNavigation";
import type { SofiaContext } from "@/types/sofia";

interface Props { context: SofiaContext }
export default function AcademicOverviewLinks({ context }: Props) {
  const { search } = useLocation();
  const metrics = journeyMetrics(context);
  const graded = context.subjects.filter(subject => subject.grade !== null).length;
  const entries = [
    { tab: "subjects", title: "Notas por matéria", detail: `${graded} de ${context.subjects.length} matérias com nota informada` },
    { tab: "tasks", title: "Tarefas e provas", detail: `${metrics.pending.length} atividades pendentes no período` },
    { tab: "attendance", title: "Frequência e sala", detail: `${context.attendanceRecords.length} aulas com presença ou ausência registrada` },
    { tab: "sofia", title: "Sofia · assistente", detail: "Conversa e relatório em uma aba exclusiva" },
  ];
  return <section className="grid items-start gap-6 lg:grid-cols-5">
    <div className="space-y-4 rounded-2xl border border-border bg-card p-6 lg:col-span-2">
      <p className="text-base font-semibold">Próximo passo da família</p>
      <h3 className="font-heading text-xl font-semibold">{metrics.pending.length ? "Acompanhar as atividades pendentes" : "Revisar os registros do período"}</h3>
      <p className="text-base leading-relaxed">{metrics.pending.length ? "Consulte os prazos e os comentários na aba Tarefas e provas. Uma tarefa pendente não indica, por si só, dificuldade de aprendizagem." : "Notas, tarefas e frequência ficam em abas separadas. A ausência de registros não significa que todas as atividades foram concluídas."}</p>
      <Link className="sofia-primary" to={parentTabHref(metrics.pending.length ? "tasks" : "subjects", search)}>{metrics.pending.length ? "Abrir tarefas e provas" : "Abrir notas por matéria"}<ArrowUpRight size={20} aria-hidden="true" /></Link>
    </div>
    <div className="overflow-hidden rounded-2xl border border-border bg-card lg:col-span-3">
      <h3 className="border-b border-border p-6 font-heading text-xl font-semibold">Cada informação em sua própria aba</h3>
      {entries.map(item => <Link key={item.tab} to={parentTabHref(item.tab, search)} className="flex min-h-20 items-center justify-between gap-4 border-b border-border p-4 last:border-b-0 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-6">
        <span><strong className="block text-base">{item.title}</strong><span className="mt-1 block text-base leading-relaxed">{item.detail}</span></span><ArrowUpRight size={20} className="shrink-0" aria-hidden="true" />
      </Link>)}
    </div>
  </section>;
}
