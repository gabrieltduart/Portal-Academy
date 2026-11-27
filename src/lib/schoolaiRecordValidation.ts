import type { SchoolData, RecordRequest } from "@/types/schoolai";
export function validateSchoolDraft(data: SchoolData, request: RecordRequest): void {
  const values = request.values;
  if (["students", "tasks"].includes(request.kind) && !data.classes.some(item => item.id === values.class_id)) throw new Error("Selecione uma turma disponível.");
  if (request.kind === "classes" && values.teacher_id && !data.members.some(item => item.user_id === values.teacher_id && item.role === "teacher")) throw new Error("Selecione um professor vinculado à escola.");
  if (request.kind === "students" && values.guardian_user_id && !data.members.some(item => item.user_id === values.guardian_user_id && item.role === "family")) throw new Error("Selecione uma conta de família vinculada à escola.");
  if (["grades", "attendance", "submissions"].includes(request.kind)) {
    const student = data.students.find(item => item.id === values.student_id);
    if (!student) throw new Error("Selecione um aluno disponível.");
    if (request.kind === "submissions") {
      const task = data.tasks.find(item => item.id === values.task_id);
      if (!task || task.class_id !== student.class_id) throw new Error("A tarefa deve pertencer à turma do aluno selecionado.");
      if (task.type === "prova") throw new Error("As provas são aplicadas em sala, não respondidas neste formulário.");
    }
  }
}
