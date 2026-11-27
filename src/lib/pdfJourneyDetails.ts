import type { PdfLayout } from "@/lib/pdfLayout";
import type { SofiaContext } from "@/types/sofia";
import { journeyMetrics, formatScore, formatSchoolDate, schoolDay } from "@/lib/journeyMetrics";

export function writeJourneyIndicators(layout: PdfLayout, context: SofiaContext) {
  const metrics = journeyMetrics(context);
  layout.paragraph(`Entregas no prazo: ${formatScore(metrics.onTime, "%")}`);
  layout.paragraph(metrics.onTime === null ? "Não há prazos vencidos suficientes ou faltam datas de entrega. Atividade concluída não comprova pontualidade." : `${metrics.onTimeCount} entregas pontuais em ${metrics.dueCount} atividades com prazo até hoje. Pendentes entram no denominador.`, 10);
  layout.paragraph(`Engajamento em sala: ${formatScore(metrics.engagement, " / 100")}`);
  layout.paragraph(metrics.engagement === null ? "Não há pontuação de participação disponível; não inferimos comportamento de notas ou presença." : `Média de ${metrics.engagementCount} registros disponíveis.`, 10);
}
export function writeJourneyDetails(layout: PdfLayout, context: SofiaContext) {
  layout.heading("7. Agenda: tarefas e provas do período");
  if (!context.activities.length) layout.paragraph("Nenhuma atividade registrada; isso não confirma ausência de provas.");
  const today = schoolDay();
  [...context.activities].sort((a, b) => a.date.localeCompare(b.date)).forEach(a => {
    const status = a.status === "pendente" ? a.date < today ? "Pendente - prazo vencido" : "Pendente" : a.status === "avaliado" ? "Avaliada" : "Entregue";
    layout.paragraph(`${formatSchoolDate(a.date)} | ${a.subject} | ${a.title}`, 11, true);
    layout.paragraph(`${a.type} | ${status} | Nota: ${formatScore(a.grade)}${a.grade === null ? "" : ` / ${a.maxGrade}`}`);
    layout.paragraph(`Entrega: ${a.submittedAt ? formatSchoolDate(a.submittedAt) : "Não registrada"}`, 10);
    if (a.teacherFeedback) layout.paragraph(`Observação do professor: ${a.teacherFeedback}`, 10);
  });
  layout.heading("8. Frequência detalhada e participação");
  const metrics = journeyMetrics(context);
  if (!context.attendanceRecords.length) layout.paragraph("Datas e quantidade de faltas não disponíveis. O percentual geral não permite calcular a quantidade de ausências.");
  else {
    layout.paragraph(`${metrics.absences.length} registro(s) de ausência em ${new Set(metrics.absences.map(a => a.date)).size} dia(s) distinto(s). A cobertura pode ser parcial.`);
    context.attendanceRecords.forEach(a => layout.paragraph(`${formatSchoolDate(a.date)} | ${a.status === "ausente" ? "Ausência" : "Presença"} | ${a.subject || "Registro geral"}${a.note ? ` | ${a.note}` : ""}`, 10));
  }
  context.engagementRecords.forEach(r => layout.paragraph(`Participação: ${formatSchoolDate(r.date)} | ${r.subject || "Registro geral"} | ${formatScore(r.score, " / 100")}${r.note ? ` | ${r.note}` : ""}`, 10));
  layout.heading("9. Observações pedagógicas registradas");
  const notes = context.subjects.filter(s => s.teacherNote);
  if (!notes.length) layout.paragraph("Não há justificativas específicas das notas registradas. Consulte os professores para compreender os critérios de avaliação.");
  notes.forEach(s => layout.paragraph(`${s.name}: ${s.teacherNote}`));
}
