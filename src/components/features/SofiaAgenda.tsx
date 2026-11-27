import { ClipboardList, CalendarClock } from "lucide-react";
import type { SofiaContext } from "@/types/sofia";
import { formatSchoolDate, formatScore, schoolDay } from "@/lib/journeyMetrics";

export default function SofiaAgenda({ context }: { context: SofiaContext }) {
  const today = schoolDay();
  const activities = [...context.activities].sort((a, b) => Number(b.status === "pendente") - Number(a.status === "pendente") || a.date.localeCompare(b.date));
  return <section className="space-y-4 rounded-3xl border border-border bg-card p-4 sm:p-6">
    <h2 className="flex items-center gap-2 font-heading text-xl font-semibold"><ClipboardList size={22} aria-hidden="true" />Tarefas e próximas provas</h2>
    <p className="text-base leading-relaxed">{context.source === "demonstration" ? "Tarefas e provas fictícias do período selecionado, apenas para demonstração. Não representam compromissos reais." : "Agenda do período selecionado. Atividades pendentes aparecem primeiro; confirme prazos vencidos com a escola."}</p>
    {!activities.length && <p className="text-base">Nenhuma atividade registrada no período. Isso não confirma que não haverá provas.</p>}
    <div className="divide-y divide-border">{activities.map((a, i) => <details key={`${a.title}-${i}`} className="py-3">
      <summary className="min-h-11 cursor-pointer space-y-2 rounded-lg focus-visible:ring-2 focus-visible:ring-ring">
        <span className="block text-base font-semibold">{a.title}</span>
        <span className="block text-base">{a.subject} · {a.type} · {formatSchoolDate(a.date)}</span>
        <span className="flex items-center gap-2 text-base"><CalendarClock size={16} aria-hidden="true" />{a.status !== "pendente" ? a.status === "avaliado" ? "Avaliada" : "Entregue" : a.date < today ? "Pendente · prazo registrado vencido" : a.date === today ? "Pendente · prazo hoje" : a.type === "prova" ? "Próxima prova" : "Pendente · prazo futuro"}</span>
      </summary>
      <div className="mt-3 space-y-2 rounded-xl bg-muted p-4 text-base leading-relaxed">
        <p>Nota: {formatScore(a.grade)}{a.grade !== null ? ` / ${a.maxGrade}` : ""}</p>
        <p>Data de entrega: {a.submittedAt ? formatSchoolDate(a.submittedAt) : "Não registrada"}</p>
        <p>{context.source === "demonstration" ? "Comentário fictício de exemplo" : context.recordOrigin === "guardian" ? "Observação inserida pelo responsável" : "Comentário do professor"}: {a.teacherFeedback || "Não há comentário pedagógico registrado."}</p>
      </div>
    </details>)}</div>
  </section>;
}
