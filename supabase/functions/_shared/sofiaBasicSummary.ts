import type { AcademicContext } from "./sofiaSchemas.ts";
import { currentSubjects, indicatorDetails, score } from "./sofiaBasicRecords.ts";

export function supportRecommendations(context: AcademicContext, subjectName?: string) {
  const attention = currentSubjects(context).filter(s => s.grade !== null && s.grade < context.approvalAverage);
  const focus = subjectName ? [subjectName] : attention.slice(0, 2).map(s => s.name);
  return [
    focus.length ? `Sugestão geral de apoio: reserve 15 a 20 minutos para revisar ${focus.join(" e ")}, usando os exercícios e materiais indicados pelo professor.` : "Sugestão geral de apoio: combine uma rotina curta de revisão dos conteúdos trabalhados em aula.",
    "Confira a agenda com o estudante e ajude a organizar as tarefas pelos prazos registrados.",
    "Pergunte quais dúvidas ficaram e leve-as ao professor. Estas sugestões não substituem a orientação pedagógica da escola.",
  ];
}
export function buildBasicNarrative(context: AcademicContext) {
  const subjects = currentSubjects(context);
  const strengths = subjects.filter(s => s.grade !== null && s.grade >= context.approvalAverage).slice(0, 4).map(s => `${s.name}: nota registrada ${score(s.grade, " / 10")}, igual ou acima da referência ${score(context.approvalAverage)}. Isso não confirma aprovação final.`);
  const attentionPoints = subjects.filter(s => s.grade !== null && s.grade < context.approvalAverage).slice(0, 3).map(s => `${s.name}: nota registrada ${score(s.grade, " / 10")}, abaixo da referência ${score(context.approvalAverage)}. Consulte o professor sobre os critérios e o apoio indicado.`);
  const missing = subjects.filter(s => s.grade === null);
  if (missing.length) attentionPoints.push(`Notas não informadas: ${missing.map(s => s.name).join(", ")}.`);
  const pending = context.activities.filter(a => a.status === "pendente" && a.type !== "prova");
  if (pending.length) attentionPoints.push(`${pending.length} tarefa(s) com status pendente no período. Consulte os prazos na agenda.`);
  if (context.student.overallAverage === null || context.student.attendance === null) attentionPoints.push("Média geral ou frequência não informada pela escola.");
  const overview = strengths.length ? `Destaques registrados: ${strengths.slice(0, 2).join(" ")}` : "Os registros não permitem destacar disciplinas acima da referência neste período.";
  return {
    summary: `Resumo básico automático dos registros, sem IA generativa. ${context.source === "demonstration" ? "Dados demonstrativos de exemplo. " : ""}${context.student.firstName} — ${context.period}.\n\n${overview}\n\n${indicatorDetails(context)}\n\n${context.coverageNote}`,
    strengths, attentionPoints: attentionPoints.slice(0, 6), recommendations: supportRecommendations(context),
  };
}
