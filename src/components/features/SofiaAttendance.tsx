import { CalendarCheck, Hand } from "lucide-react";
import type { SofiaContext } from "@/types/sofia";
import { journeyMetrics, formatSchoolDate, formatScore } from "@/lib/journeyMetrics";
import AttendanceBySubject from "@/components/features/AttendanceBySubject";
import AttendanceLessonList from "@/components/features/AttendanceLessonList";

export default function SofiaAttendance({ context }: { context: SofiaContext }) {
  const metrics = journeyMetrics(context);
  const absenceDates = [...new Set(metrics.absences.map(a => a.date))];
  return <section className="space-y-5 rounded-3xl border border-border bg-card p-4 sm:p-6">
    <h2 className="flex items-center gap-2 font-heading text-xl font-semibold"><CalendarCheck size={22} aria-hidden="true" />Frequência e participação</h2>
    <p className="text-base leading-relaxed">{context.source === "demonstration" ? "Presença nas aulas fictícias de exemplo" : context.recordOrigin === "guardian" ? "Presença nas aulas cadastradas pelo responsável" : "Presença geral registrada"}: <strong>{formatScore(context.student.attendance, "%")}</strong>. {context.source === "demonstration" ? "Percentual calculado apenas sobre as aulas simuladas; não corresponde à frequência de um aluno real." : context.recordOrigin === "guardian" ? "Percentual calculado somente sobre os registros pessoais, com cobertura parcial; não é frequência oficial." : "O percentual não informa, por si só, a quantidade de faltas."}</p>
    <AttendanceBySubject context={context} />
    <AttendanceLessonList context={context} />
    <section className="space-y-3">
      <h3 className="text-lg font-semibold">Ausências registradas</h3>
      {!context.attendanceRecords.length ? <p className="text-base leading-relaxed">Não há registros detalhados de frequência no período. Não é possível afirmar quantas faltas houve ou em quais datas.</p> : <>
        <p className="text-base">{metrics.absences.length} registro(s) de ausência em {absenceDates.length} dia(s) distinto(s), entre {formatSchoolDate(context.periodRange.start)} e {formatSchoolDate(context.periodRange.end)}.</p>
        <ul className="space-y-2 text-base">{metrics.absences.map((a, i) => <li key={i} className="rounded-xl bg-muted p-3"><strong>{formatSchoolDate(a.date)}</strong> · {a.subject || "Registro geral"}{a.note ? ` — ${a.note}` : ""}</li>)}</ul>
        {!metrics.absences.length && <p className="text-base">Nenhuma ausência nos registros disponíveis; a cobertura pode ser parcial.</p>}
      </>}
    </section>
    <section className="space-y-3 border-t border-border pt-4">
      <h3 className="flex items-center gap-2 text-lg font-semibold"><Hand size={20} aria-hidden="true" />Engajamento em sala</h3>
      <p className="text-base leading-relaxed">{metrics.engagement === null ? "Sem pontuação registrada. A Sofia não infere comportamento a partir de notas ou presença." : `Média de ${metrics.engagementCount} avaliações disponíveis: ${formatScore(metrics.engagement, " / 100")}.`}</p>
      <ul className="space-y-2 text-base">{context.engagementRecords.map((r, i) => <li key={i} className="rounded-xl bg-muted p-3">{formatSchoolDate(r.date)} · {r.subject || "Registro geral"} · {formatScore(r.score, " / 100")}{r.note ? ` — ${r.note}` : ""}</li>)}</ul>
    </section>
  </section>;
}
