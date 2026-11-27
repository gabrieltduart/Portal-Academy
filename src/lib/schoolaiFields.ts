import type { RecordKind, SchoolData } from "@/types/schoolai";
import type { SchoolFieldSpec } from "@/types/schoolaiForms";
export function schoolRecordFields(kind: RecordKind, data: SchoolData): SchoolFieldSpec[] {
  const classes = data.classes.map(item => ({ value: item.id, label: `${item.name} · ${item.subject}` }));
  const students = data.students.map(item => ({ value: item.id, label: item.name }));
  const group: SchoolFieldSpec = { name: "class_id", label: "Turma", type: "select", options: classes };
  const student: SchoolFieldSpec = { name: "student_id", label: "Aluno", type: "select", options: students };
  const subject: SchoolFieldSpec = { name: "subject", label: "Disciplina", max: 100, defaultValue: data.classes[0]?.subject || "" };
  const date: SchoolFieldSpec = { name: "due_date", label: "Data limite", type: "date", defaultValue: new Date().toISOString().slice(0, 10) };
  if (kind === "members") return [{ name: "display_name", label: "Nome de exibição", max: 120 }, { name: "email", label: "E-mail da conta já verificada", type: "email" }, { name: "role", label: "Perfil autorizado", type: "select", options: [{ value: "teacher", label: "Professor" }, { value: "family", label: "Responsável" }] }];
  if (kind === "classes") return [{ name: "name", label: "Nome da turma", max: 100 }, subject, { name: "teacher_id", label: "Professor responsável", type: "select", optional: true, options: data.members.filter(item => item.role === "teacher").map(item => ({ value: item.user_id, label: item.display_name })) }];
  if (kind === "students") return [{ name: "name", label: "Nome do aluno", max: 120 }, group, { name: "guardian_user_id", label: "Conta do responsável", type: "select", optional: true, options: data.members.filter(item => item.role === "family").map(item => ({ value: item.user_id, label: item.display_name })) }];
  if (kind === "grades") return [student, subject, { name: "term", label: "Período de avaliação", max: 60, defaultValue: "2º semestre" }, { name: "score", label: "Nota (0 a 10)", type: "number", max: 10 }];
  if (kind === "attendance") return [student, { name: "date", label: "Data da aula", type: "date", defaultValue: new Date().toISOString().slice(0, 10) }, { name: "status", label: "Presença", type: "select", options: [{ value: "presente", label: "Presente" }, { value: "ausente", label: "Ausente" }, { value: "justificada", label: "Ausência justificada" }] }];
  if (kind === "tasks") return [group, { name: "title", label: "Título da atividade", max: 160 }, subject, date, { name: "type", label: "Tipo", type: "select", options: [{ value: "tarefa", label: "Tarefa" }, { value: "prova", label: "Prova" }, { value: "projeto", label: "Projeto" }] }, { name: "description", label: "Orientações", type: "textarea", optional: true, max: 3000 }];
  if (kind === "notices") return [{ name: "title", label: "Título do comunicado", max: 160 }, { name: "content", label: "Mensagem para a comunidade", type: "textarea", max: 3000 }];
  if (kind === "finance") return [{ name: "description", label: "Descrição do lançamento", max: 160 }, { name: "amount", label: "Valor em reais", type: "number", max: 10000000 }, date, { name: "status", label: "Situação do recebimento", type: "select", options: [{ value: "pendente", label: "Pendente" }, { value: "pago", label: "Recebido (registro manual)" }] }];
  return [student, { name: "task_id", label: "Atividade", type: "select", options: data.tasks.filter(item => item.type !== "prova").map(item => ({ value: item.id, label: item.title })) }, { name: "content", label: "Resposta / entrega em texto", type: "textarea", max: 4000 }];
}
