import type { AcademicFieldDefinition, EntryKind } from "@/types/academicEntry";

const SUBJECT: AcademicFieldDefinition = { name: "subject", label: "Matéria", required: true };
const NOTE: AcademicFieldDefinition = { name: "note", label: "Observação copiada do registro escolar (opcional)", type: "textarea", maxLength: 3000 };
const PERIOD: AcademicFieldDefinition[] = [
  { name: "label", label: "Nome do período", required: true },
  { name: "kind", label: "Tipo de período", required: true, options: [{ value: "month", label: "Mês" }, { value: "quarter", label: "Trimestre" }] },
  { name: "start", label: "Início do período", type: "date", required: true },
  { name: "end", label: "Fim do período", type: "date", required: true },
  { name: "approvalAverage", label: "Média de referência da escola (0 a 10)", type: "decimal", required: true, min: 0, max: 10 },
];
export const ENTRY_LABELS: Record<EntryKind, string> = {
  student: "Aluno e primeiro período", period: "Novo período", grade: "Nota por matéria",
  task: "Tarefa ou prova", attendance: "Presença em sala", engagement: "Participação em sala",
};
export const ACADEMIC_FIELDS: Record<EntryKind, AcademicFieldDefinition[]> = {
  student: [
    { name: "name", label: "Nome completo do aluno", required: true },
    { name: "grade", label: "Série / ano escolar", required: true },
    { name: "className", label: "Turma", required: true },
    { name: "schoolName", label: "Nome da escola", required: true }, ...PERIOD,
  ],
  period: PERIOD,
  grade: [SUBJECT,
    { name: "grade", label: "Nota da matéria no período (0 a 10)", type: "decimal", required: true, min: 0, max: 10 },
    { name: "previousGrade", label: "Nota anterior, se conhecida (opcional)", type: "decimal", min: 0, max: 10 },
    { name: "teacher", label: "Professor(a) (opcional)" }, NOTE],
  task: [SUBJECT, { name: "title", label: "Título da atividade", required: true },
    { name: "type", label: "Tipo de atividade", required: true, options: [{ value: "exercício", label: "Exercício" }, { value: "trabalho", label: "Trabalho" }, { value: "projeto", label: "Projeto" }, { value: "prova", label: "Prova" }] },
    { name: "date", label: "Prazo / data da prova", type: "date", required: true },
    { name: "status", label: "Situação", required: true, options: [{ value: "pendente", label: "Pendente" }, { value: "entregue", label: "Entregue" }, { value: "avaliado", label: "Avaliada" }] },
    { name: "grade", label: "Nota da atividade avaliada (0 a 10, opcional)", type: "decimal", min: 0, max: 10 },
    { name: "submittedAt", label: "Data de entrega, se conhecida (opcional)", type: "date" }, NOTE],
  attendance: [SUBJECT, { name: "date", label: "Data da aula", type: "date", required: true },
    { name: "status", label: "Presença na aula", required: true, options: [{ value: "presente", label: "Presente" }, { value: "ausente", label: "Ausente" }] }, NOTE],
  engagement: [SUBJECT, { name: "date", label: "Data da avaliação de participação", type: "date", required: true },
    { name: "score", label: "Participação informada pela escola (0 a 100)", type: "decimal", required: true, min: 0, max: 100 }, NOTE],
};
export const ENTRY_HELP: Record<EntryKind, string> = {
  student: "Cadastre os dados reais do aluno. O vínculo será criado apenas com sua conta, sem pesquisar alunos de outras famílias.",
  period: "Cadastre um período sem sobrepor as datas dos períodos pessoais existentes.",
  grade: "Copie a nota de 0 a 10 do boletim. Cada matéria recebe uma nota por período; o cadastro não altera notas anteriores.",
  task: "Registre uma tarefa ou prova e sua situação atual. Uma atividade pendente não deve ter nota nem data de entrega.",
  attendance: "Uma entrada representa uma aula da matéria nesta data. Registre presença e ausência para obter o percentual das aulas cadastradas.",
  engagement: "Copie uma avaliação de participação da escola; não estime comportamento a partir de notas ou frequência.",
};
