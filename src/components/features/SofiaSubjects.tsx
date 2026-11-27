import { BookOpen, CircleAlert, CheckCircle2, Cpu } from "lucide-react";
import type { SofiaContext } from "@/types/sofia";
import { formatScore } from "@/lib/journeyMetrics";

export default function SofiaSubjects({ context }: { context: SofiaContext }) {
  return <section className="space-y-4 rounded-3xl border border-border bg-card p-4 sm:p-6">
    <h2 className="flex items-center gap-2 font-heading text-xl font-semibold"><BookOpen size={22} aria-hidden="true" />Notas por matéria</h2>
    <p className="text-base leading-relaxed">{context.source === "demonstration" ? "Referência fictícia" : "Referência escolar"}: {formatScore(context.approvalAverage, " / 10")}. Não confirma aprovação final.</p>
    {!context.subjects.length && <p className="text-base">Não há notas registradas neste período.</p>}
    <div className="divide-y divide-border">{context.subjects.map(subject => {
      const attention = subject.grade !== null && subject.grade < context.approvalAverage;
      const technology = /tecnologia|robótica/i.test(subject.name);
      return <details key={subject.name} className={`group py-3 ${technology ? "rounded-xl bg-accent px-3" : ""}`}>
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-lg focus-visible:ring-2 focus-visible:ring-ring">
          <span className="space-y-1"><span className="flex items-center gap-2 text-base font-semibold">{technology && <Cpu size={20} aria-hidden="true" />}{subject.name}</span><span className="flex items-center gap-1 text-base">{subject.grade === null ? "Nota não registrada" : attention ? <><CircleAlert size={16} aria-hidden="true" />Precisa de atenção</> : <><CheckCircle2 size={16} aria-hidden="true" />Dentro da referência</>}</span></span>
          <span className="shrink-0 text-lg font-bold">{formatScore(subject.grade)}</span>
        </summary>
        <div className="mt-3 space-y-2 rounded-xl bg-muted p-4 text-base leading-relaxed">
          <p>Professor(a): {subject.teacher || "Não informado"}</p>
          <p>Nota anterior: {formatScore(subject.previousGrade)}. {subject.previousGrade !== null && subject.grade !== null ? `Variação: ${formatScore(subject.grade - subject.previousGrade)} ponto(s).` : "Sem histórico suficiente para comparar."}</p>
          <p>{context.source === "demonstration" ? "Observação fictícia de exemplo" : context.recordOrigin === "guardian" ? "Observação inserida pelo responsável" : "Observação pedagógica"}: {subject.teacherNote || "Não há justificativa da nota registrada. Para entender a avaliação, fale com o professor."}</p>
        </div>
      </details>;
    })}</div>
    <p className="text-base">Selecione uma matéria para ver o professor, a comparação e as observações disponíveis.</p>
  </section>;
}
