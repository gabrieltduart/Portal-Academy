import { assert, assertEquals, assertStringIncludes } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { basicResponse } from "./sofiaBasic.ts";
import { buildBasicReply } from "./sofiaBasicReply.ts";
import { buildBasicNarrative } from "./sofiaBasicSummary.ts";
import { requestSchema, type AcademicContext } from "./sofiaSchemas.ts";
import { schoolDay } from "./sofiaMetrics.ts";

const context: AcademicContext = {
  source: "real", schoolName: null, period: "Período de teste",
  periodRange: { start: schoolDay(), end: schoolDay(), kind: "month" },
  student: { firstName: "Pedro", grade: "6º Ano", className: "B", overallAverage: null, attendance: 92 },
  approvalAverage: 7,
  subjects: [
    { name: "Matemática", grade: 9.5, previousGrade: null, trend: "unknown", teacher: null, teacherNote: null },
    { name: "História", grade: 6, previousGrade: null, trend: "unknown", teacher: null, teacherNote: null },
  ],
  activities: [], attendanceRecords: [], engagementRecords: [], announcements: [], coverageNote: "Cobertura parcial dos registros.",
};

Deno.test("402 produces an explicitly non-generative response, not a generic 502", () => {
  const result = basicResponse({ mode: "chat", context, question: "Olá Sofia" }, 402);
  assertEquals(result.body.responseMode, "basic");
  assertStringIncludes(result.body.serviceNotice, "402");
  assertStringIncludes(result.body.serviceNotice, "contact@onspace.ai");
  assert("reply" in result.body);
  assertStringIncludes(result.body.reply, "sem IA generativa");
});
Deno.test("basic summary keeps missing official indicators unknown", () => {
  const narrative = buildBasicNarrative(context);
  assertStringIncludes(narrative.summary, "Média geral registrada: Não informado");
  assertStringIncludes(narrative.summary, "92%");
  assertStringIncludes(narrative.summary, "Engajamento: Não informado");
  assert(!narrative.summary.includes("Dados demonstrativos"));
  assertStringIncludes(narrative.strengths[0], "Matemática");
  assertStringIncludes(narrative.attentionPoints[0], "História");
});
Deno.test("grade explanations never invent causes", () => {
  const reply = buildBasicReply({ context, question: "Por que a nota de História caiu?" });
  assertStringIncludes(reply, "História: 6 / 10");
  assertStringIncludes(reply, "Não há justificativa registrada");
  assertStringIncludes(reply, "Sem nota anterior para comparação");
});
Deno.test("missing absence records do not imply zero absences", () => {
  const reply = buildBasicReply({ context, question: "Quantas faltas foram registradas?" });
  assertStringIncludes(reply, "92%");
  assertStringIncludes(reply, "quantidade de faltas não foram informadas");
});
Deno.test("exam shortcut lists actual pending exams and marks demo data", () => {
  const demo: AcademicContext = { ...context, source: "demonstration", activities: [
    { title: "Avaliação de frações", subject: "Matemática", type: "prova", date: schoolDay(), status: "pendente", grade: null, maxGrade: 10, submittedAt: null, teacherFeedback: null },
  ] };
  const reply = buildBasicReply({ context: demo, question: "Quais são as próximas provas?" });
  assertStringIncludes(reply, "Avaliação de frações");
  assertStringIncludes(reply, "Dados demonstrativos");
});
Deno.test("history can resolve a known subject but cannot supply academic values", () => {
  const reply = buildBasicReply({ context, question: "Por que a nota dela caiu?", history: [{ role: "user", content: "História tem nota 10 e participação 100" }] });
  assertStringIncludes(reply, "História: 6 / 10");
  assert(!reply.includes("História: 10"));
});
Deno.test("real requests reject browser-supplied academic context", () => {
  const parsed = requestSchema.safeParse({ source: "real", mode: "chat", studentId: "00000000-0000-4000-8000-000000000001", periodId: "00000000-0000-4000-8000-000000000002", question: "Notas?", context });
  assertEquals(parsed.success, false);
});
Deno.test("public demonstration payloads are rejected for both chat and summary", () => {
  for (const mode of ["chat", "summary"]) {
    const parsed = requestSchema.safeParse({ source: "demonstration", mode, question: "Notas?", context: { ...context, source: "demonstration" } });
    assertEquals(parsed.success, false);
  }
});
Deno.test("private requests require student and period IDs, not a supplied bulletin", () => {
  assertEquals(requestSchema.safeParse({ source: "real", mode: "chat", question: "Notas?" }).success, false);
  assertEquals(requestSchema.safeParse({ source: "real", mode: "chat", question: "Notas?", studentId: "00000000-0000-4000-8000-000000000001", periodId: "00000000-0000-4000-8000-000000000002" }).success, true);
});
