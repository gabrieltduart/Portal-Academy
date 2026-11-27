import type { RecordKind, SchoolData, SchoolRecord } from "@/types/schoolai";
import { schoolDate, gradeLabel, money } from "@/lib/schoolaiFormat";
import { SCHOOL_ROLE_LABELS } from "@/constants/schoolaiNavigation";
export interface SchoolDisplayRow { record: SchoolRecord; cells: string[] }
export const RECORD_HEADERS: Record<RecordKind, string[]> = { students: ["Aluno", "Turma", "Acesso da família"], members: ["Pessoa", "Perfil", "Situação"], classes: ["Turma", "Disciplina", "Professor", "Alunos visíveis"], grades: ["Aluno", "Disciplina", "Período", "Nota"], attendance: ["Data", "Aluno", "Turma", "Situação"], finance: ["Descrição", "Vencimento", "Valor", "Situação"], tasks: [], notices: [], submissions: [] };
export function schoolRows(kind: RecordKind, data: SchoolData): SchoolDisplayRow[] {
  const group = (id: string) => data.classes.find(item => item.id === id)?.name || "Turma indisponível";
  const student = (id: string) => data.students.find(item => item.id === id)?.name || "Aluno indisponível";
  const member = (id: string | null, empty: string) => id ? data.members.find(item => item.user_id === id)?.display_name || "Conta vinculada" : empty;
  if (kind === "students") return data.students.map(item => ({ record: item, cells: [item.name, group(item.class_id), member(item.guardian_user_id, "Aguardando vínculo")] }));
  if (kind === "members") return data.members.map(item => ({ record: item, cells: [item.display_name, SCHOOL_ROLE_LABELS[item.role], "Conta vinculada"] }));
  if (kind === "classes") return data.classes.map(item => ({ record: item, cells: [item.name, item.subject, member(item.teacher_id, "Sem professor"), String(data.students.filter(student => student.class_id === item.id).length)] }));
  if (kind === "grades") return data.grades.map(item => ({ record: item, cells: [student(item.student_id), item.subject, item.term, `${gradeLabel(Number(item.score))} / 10`] }));
  if (kind === "attendance") return [...data.attendance].sort((a, b) => b.date.localeCompare(a.date)).map(item => ({ record: item, cells: [schoolDate(item.date), student(item.student_id), group(item.class_id), item.status === "presente" ? "Presente" : item.status === "justificada" ? "Ausência justificada" : "Ausente"] }));
  if (kind === "finance") return [...data.finance].sort((a, b) => a.due_date.localeCompare(b.due_date)).map(item => ({ record: item, cells: [item.description, schoolDate(item.due_date), money(Number(item.amount)), item.status === "pago" ? "Recebido · manual" : "Pendente"] }));
  return [];
}
