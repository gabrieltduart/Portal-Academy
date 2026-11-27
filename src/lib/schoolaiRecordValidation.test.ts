import { assertSchoolCheck, assertSchoolFailure } from "@/lib/schoolaiTestAssertions";
import { createSchoolDemo } from "@/constants/schoolaiDemo";
import { validateSchoolDraft } from "@/lib/schoolaiRecordValidation";
import { schoolRecordSchema } from "@/lib/schoolaiSchemas";
import { schoolRecordFields } from "@/lib/schoolaiFields";

// Native TypeScript verification functions; no external test runner dependency.
export async function runSchoolaiRecordChecks(): Promise<string> {
  const data = createSchoolDemo();
  await assertSchoolFailure(() => validateSchoolDraft(data, { kind: "submissions", values: { student_id: "s1", task_id: "t3", content: "Resposta de exemplo" } }), "turma do aluno");
  await assertSchoolFailure(() => validateSchoolDraft(data, { kind: "submissions", values: { student_id: "s1", task_id: "t2", content: "Resposta de exemplo" } }), "provas são aplicadas em sala");
  validateSchoolDraft(data, { kind: "submissions", values: { student_id: "s1", task_id: "t1", content: "Protótipo sustentável" } });
  await assertSchoolFailure(() => validateSchoolDraft(data, { kind: "classes", values: { name: "Turma de exemplo", subject: "Tecnologia", teacher_id: "unknown-account" } }), "professor vinculado");
  assertSchoolCheck(schoolRecordSchema(schoolRecordFields("grades", data)).safeParse({ student_id: "s1", subject: "Matemática", term: "2º semestre", score: "0" }).success, "A grade of zero is valid.");
  assertSchoolCheck(!schoolRecordSchema(schoolRecordFields("finance", data)).safeParse({ description: "Exemplo", amount: "-10", due_date: "2026-11-09", status: "pendente" }).success, "Negative financial amounts are rejected.");
  return "Portal Academy: verificações dos vínculos e dos lançamentos concluídas.";
}
