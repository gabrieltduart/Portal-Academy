import type { SofiaContext } from "@/types/sofia";
import type { SofiaReport } from "@/types";
import { reportFromContext } from "@/lib/sofiaContext";
import { formatScore } from "@/lib/journeyMetrics";

export function presentationReport(context: SofiaContext): SofiaReport {
  const strongest = [...context.subjects].filter(subject => subject.grade !== null).sort((a, b) => (b.grade ?? 0) - (a.grade ?? 0)).slice(0, 2);
  const attention = context.subjects.filter(subject => subject.grade !== null && subject.grade < context.approvalAverage);
  const pending = context.activities.filter(activity => activity.status === "pendente");
  return { ...reportFromContext("Alex (aluno fictício)", context),
    summary: `Na amostra fictícia de ${context.period}, Alex apresenta média ${formatScore(context.student.overallAverage)} e presença de ${formatScore(context.student.attendance, "%")}. Tecnologia e Robótica é um destaque. Matemática merece acompanhamento. Estes resultados são exemplos, não um boletim oficial nem uma avaliação de um aluno real.`,
    strengths: strongest.map(subject => `${subject.name}: ${formatScore(subject.grade)} / 10. ${subject.teacherNote || "Bom desempenho na amostra."}`),
    attentionPoints: [...attention.map(subject => `${subject.name}: ${formatScore(subject.grade)} / 10, abaixo da referência fictícia ${formatScore(context.approvalAverage)}.`), `${pending.length} atividades pendentes na amostra de exemplo.`],
    recommendations: ["Reservar 20 minutos para revisar frações e equações, com pausas e sem pressão.", "Organizar um calendário de tarefas e confirmar prazos com o professor.", "Valorizar os projetos de Tecnologia e Robótica e acompanhar a presença em sala."],
  };
}
export function presentationReply(question: string, context: SofiaContext): string {
  const text = question.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const report = presentationReport(context);
  const prefix = "**Resposta programada de demonstração · dados fictícios**\n\n";
  if (/saude|diagnost|psicolog|medic|tea|tdah/.test(text)) return prefix + "Não consulto a ficha de saúde nem as conversas privadas. Para testar o agendamento, use Atendimento psicológico; nesta apresentação não há consulta clínica real.";
  if (/frequ|falta|presenca/.test(text)) return prefix + `A presença na amostra é **${formatScore(context.student.attendance, "%")}**. Foram simuladas ${context.attendanceRecords.length} aulas e ${context.attendanceRecords.filter(record => record.status === "ausente").length} ausência(s). Confira a aba Frequência e sala; a amostra não cobre todo o período.`;
  if (/tarefa|prova|atividade|prazo/.test(text)) return prefix + context.activities.map(activity => `${activity.subject}: ${activity.title} · ${activity.status}.`).join("\n");
  const subject = context.subjects.find(item => text.includes(item.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(" ")[0]));
  if (subject) return prefix + `**${subject.name}: ${formatScore(subject.grade)} / 10**. Nota anterior: ${formatScore(subject.previousGrade)}. ${subject.teacherNote || "Sem observação na amostra."}\n\n` + report.recommendations[0];
  if (/casa|ajud|organiz|estud|recomenda/.test(text)) return prefix + report.recommendations.join("\n\n");
  return prefix + report.summary + "\n\nVocê pode perguntar sobre Matemática, Tecnologia, tarefas, frequência ou apoio em casa. Fora desses temas, esta simulação mostra o resumo; não é uma IA generativa.";
}
