import type { AcademicContext } from "./sofiaSchemas.ts";
import { calculatedIndicators, schoolDay } from "./sofiaMetrics.ts";

export const score = (value: number | null, suffix = "") => value === null ? "Não informado" : `${value.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}${suffix}`;
export const dateLabel = (value: string) => value.slice(0, 10).split("-").reverse().join("/");
export const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export function currentSubjects(context: AcademicContext) {
  return [...context.subjects].sort((a, b) => (b.grade ?? -1) - (a.grade ?? -1));
}
export function gradeDetails(context: AcademicContext, subjectName?: string, explain = false) {
  const subjects = subjectName ? context.subjects.filter(s => s.name === subjectName) : currentSubjects(context);
  if (!subjects.length) return "Não há notas registradas neste período. Consulte a escola para atualizar o boletim.";
  return subjects.map(s => {
    const previous = s.grade !== null && s.previousGrade !== null ? ` Nota anterior registrada: ${score(s.previousGrade, " / 10")}.` : " Sem nota anterior para comparação.";
    const comments = [s.teacherNote, ...context.activities.filter(a => a.subject === s.name).map(a => a.teacherFeedback)].filter((note): note is string => !!note);
    const reason = explain ? comments.length ? ` Observações registradas pelo professor: ${comments.join("; ")}.` : " Não há justificativa registrada para essa nota. Converse com o professor sobre os critérios de avaliação." : "";
    return `• ${s.name}: ${score(s.grade, " / 10")}.${previous}${reason}`;
  }).join("\n");
}
export function agendaDetails(context: AcademicContext, exams: boolean, subjectName?: string) {
  const today = schoolDay();
  const activities = context.activities.filter(a => a.status === "pendente" && (exams ? a.type === "prova" && a.date >= today : a.type !== "prova") && (!subjectName || a.subject === subjectName)).sort((a, b) => a.date.localeCompare(b.date));
  if (!activities.length) return exams ? "Não há próximas provas registradas neste período. Isso não confirma que não haverá provas; confira a agenda com a escola." : "Não há tarefas pendentes registradas neste período. A agenda pode estar incompleta; confirme com a escola.";
  return `${exams ? "Próximas provas registradas" : "Tarefas pendentes registradas"}:\n${activities.slice(0, 15).map(a => `• ${dateLabel(a.date)} — ${a.subject}: ${a.title}${a.date < today ? " (prazo registrado vencido)" : a.date === today ? " (hoje)" : ""}.`).join("\n")}${activities.length > 15 ? "\nHá mais registros; consulte a seção de tarefas." : ""}`;
}
export function attendanceDetails(context: AcademicContext) {
  const indicators = calculatedIndicators(context);
  const general = `Frequência geral registrada: ${score(context.student.attendance, "%")}.`;
  if (indicators.recordedAbsences === null) return `${general}\nAs datas e a quantidade de faltas não foram informadas. Não calculo faltas a partir do percentual de presença.`;
  const dates = indicators.distinctAbsenceDates ?? [];
  return `${general}\n${indicators.recordedAbsences} registro(s) de ausência em ${dates.length} dia(s) distinto(s).${dates.length ? `\nDatas: ${dates.slice(0, 30).map(dateLabel).join(", ")}.${dates.length > 30 ? " Consulte a seção de frequência para as demais datas." : ""}` : ""}\nOs registros podem representar aulas e ter cobertura parcial; não confirmam a frequência de outros períodos.`;
}
export function indicatorDetails(context: AcademicContext) {
  const indicators = calculatedIndicators(context);
  return `Média geral registrada: ${score(context.student.overallAverage, " / 10")}.\nFrequência geral: ${score(context.student.attendance, "%")}.\nEntregas no prazo: ${score(indicators.onTimePercent, "%")}${indicators.onTimePercent === null ? " (faltam prazos vencidos ou datas de entrega)" : ` (${indicators.deliveriesOnTime} de ${indicators.activitiesDue} atividades com prazo até hoje)`}.\nEngajamento: ${score(indicators.engagementScore, " / 100")}${indicators.engagementScore === null ? " (sem pontuação registrada)" : ` (${indicators.engagementSamples} registros)`}.`;
}
