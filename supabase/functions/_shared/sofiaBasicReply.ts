import type { AcademicContext } from "./sofiaSchemas.ts";
import { agendaDetails, attendanceDetails, gradeDetails, indicatorDetails, normalize } from "./sofiaBasicRecords.ts";
import { buildBasicNarrative, supportRecommendations } from "./sofiaBasicSummary.ts";

interface BasicChatInput { context: AcademicContext; question?: string; history?: { role: "user" | "assistant"; content: string }[] }
export function buildBasicReply({ context, question = "", history = [] }: BasicChatInput) {
  const text = normalize(question);
  const subjectIn = (input: string) => context.subjects.find(s => input.includes(normalize(s.name)) || (normalize(s.name).includes("tecnologia") && /tecnologia|robotica/.test(input)));
  const directSubject = subjectIn(text);
  // History is used only to resolve a subject name already present in authorized records, never as evidence.
  const followUp = /\b(essa|esse|dela|dele|nela|nele|isso)\b/.test(text) ? subjectIn(normalize(history.filter(h => h.role === "user").at(-1)?.content ?? "")) : undefined;
  const subject = directSubject ?? followUp;
  let reply: string;
  if (/\b(ia|sofia)\b/.test(text) && /respond|funcion|convers|erro|dispon/.test(text)) reply = "A IA generativa está indisponível nesta consulta. Posso responder no modo básico sobre os registros escolares: notas, tarefas, próximas provas e frequência. O aviso acima mostra o motivo da indisponibilidade; para verificar questões de uso ou pagamento, contate contact@onspace.ai.";
  else if (/ajud|apoi|dific|melhor|estudar/.test(text)) reply = `${subject ? `Apoio em ${subject.name}` : "Sugestões gerais de apoio em casa"}:\n${supportRecommendations(context, subject?.name).map(s => `• ${s}`).join("\n")}`;
  else if (/por que|porque|motivo|justific|caiu|queda/.test(text) && /nota|media/.test(text)) reply = gradeDetails(context, subject?.name, true);
  else if (/prova|exame|avaliac/.test(text)) reply = agendaDetails(context, true, subject?.name);
  else if (/tarefa|penden|atividade|trabalho|projeto|entrega/.test(text)) reply = agendaDetails(context, false, subject?.name);
  else if (/falta|ausen|frequen|presen/.test(text)) reply = attendanceDetails(context);
  else if (/engaja|particip|pontual|indicador/.test(text)) reply = indicatorDetails(context);
  else if (/resumo|geral|boletim|desempenho|como .*esta|como .*vai/.test(text)) reply = buildBasicNarrative(context).summary;
  else if (subject || /nota|materia|disciplina|media|por que|porque|caiu|queda/.test(text)) reply = gradeDetails(context, subject?.name, /por que|porque|motivo|justific|caiu|queda/.test(text));
  else if (/^(oi|ola|bom dia|boa tarde|boa noite|tudo bem|quem e voce|quem e sofia|voce responde)(?:\s+sofia)?[!?.\s]*$/.test(text)) reply = `Olá! Sou a Sofia, assistente virtual deste portal escolar. Posso consultar os registros de ${context.student.firstName} neste período. Pergunte sobre notas, tarefas pendentes, próximas provas ou faltas.`;
  else reply = "No modo básico, reconheço perguntas sobre notas, resumo do período, tarefas pendentes, próximas provas, frequência e apoio em casa. Ainda não consigo interpretar livremente outras perguntas. Escolha um atalho abaixo ou pergunte, por exemplo: ‘Quais tarefas estão pendentes?’ Para avaliação pedagógica, procure a escola.";
  const source = context.source === "demonstration" ? "Dados demonstrativos, não um boletim real." : `Consulta limitada aos registros de ${context.student.firstName}, em ${context.period}.`;
  return `${reply}\n\n${source}\nResposta básica automática baseada nos registros disponíveis, sem IA generativa.`;
}
