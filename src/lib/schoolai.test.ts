import { assertSchoolCheck, assertSchoolFailure } from "@/lib/schoolaiTestAssertions";
import { createSchoolDemo, DEMO_SCHOOL } from "@/constants/schoolaiDemo";
import { applyDemoRecord, visibleDemoData } from "@/lib/schoolaiDemo";
import { simulateSchoolAssistant } from "@/lib/schoolaiAssistant";
import { schoolRecordFields } from "@/lib/schoolaiFields";
import { schoolRecordSchema } from "@/lib/schoolaiSchemas";

// Explicitly invoked checks; never run automatically during application startup.
export async function runSchoolaiChecks(): Promise<string> {
  const data = createSchoolDemo();
  const family = visibleDemoData(data, "family");
  assertSchoolCheck(family.students.length === 1 && family.students[0].name === "Alex M.", "Only the family-linked student is visible.");
  assertSchoolCheck(family.finance.length === 0, "Family financial data is inaccessible.");
  assertSchoolCheck(family.grades.every(item => item.student_id === "s1"), "Family grades belong to the linked student.");
  assertSchoolCheck(!family.tasks.some(item => item.class_id === "c2"), "Other classes' tasks are hidden.");

  const teacher = visibleDemoData(data, "teacher");
  assertSchoolCheck(teacher.classes.length === 1 && teacher.classes[0].id === "c1", "Teacher sees only the assigned class.");
  assertSchoolCheck(teacher.students.length === 3 && teacher.finance.length === 0, "Teacher access is scoped.");

  const changed = applyDemoRecord(data, { kind: "grades", id: "g2", values: { student_id: "s1", subject: "Matemática", term: "2º semestre", score: "8.2" } });
  assertSchoolCheck(visibleDemoData(changed, "family").grades.find(item => item.id === "g2")?.score === 8.2, "Teacher changes appear in the family demonstration.");
  await assertSchoolFailure(() => applyDemoRecord(data, { kind: "grades", values: { student_id: "s1", subject: "Matemática", term: "2º semestre", score: "8" } }));

  assertSchoolCheck(!schoolRecordSchema(schoolRecordFields("grades", data)).safeParse({ student_id: "s1", subject: "Matemática", term: "Semestre", score: "11" }).success, "Grades above 10 are rejected.");
  assertSchoolCheck(!schoolRecordSchema(schoolRecordFields("attendance", data)).safeParse({ student_id: "s1", date: "2026-02-31", status: "presente" }).success, "Invalid calendar dates are rejected.");

  const context = { data: family, school: DEMO_SCHOOL, role: "family" as const, demo: true };
  assertSchoolCheck((await simulateSchoolAssistant("Qual a próxima prova?", context)).includes("raciocínio lógico"), "Exam answer uses the authorized context.");
  assertSchoolCheck((await simulateSchoolAssistant("Como trancar a matrícula?", context)).includes("não efetuo"), "The assistant does not claim to change enrollment.");
  assertSchoolCheck((await simulateSchoolAssistant("Diagnóstico de saúde", context)).includes("não consulto fichas"), "The assistant does not retrieve health records.");
  return "Portal Academy: verificações de demonstração, validação e respostas concluídas.";
}
