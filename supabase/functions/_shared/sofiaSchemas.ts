import { z } from "https://esm.sh/zod@3.23.8";

const text = z.string().max(3000);
const grade = z.number().min(0).max(10).nullable();
export const contextSchema = z.object({
  source: z.enum(["demonstration", "real"]), recordOrigin: z.enum(["school", "guardian"]).optional(), schoolName: text.nullable(), period: text,
  periodRange: z.object({ start: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), end: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), kind: z.enum(["month", "quarter"]) }),
  student: z.object({ firstName: text, grade: text, className: text, overallAverage: grade, attendance: z.number().min(0).max(100).nullable() }),
  approvalAverage: z.number().min(0).max(10),
  subjects: z.array(z.object({ name: text, grade, previousGrade: grade, trend: z.enum(["up", "down", "stable", "unknown"]), teacher: text.nullable(), teacherNote: text.nullable() })).max(50),
  activities: z.array(z.object({ title: text, subject: text, type: z.enum(["prova", "trabalho", "exercício", "projeto"]), date: z.string(), status: z.enum(["pendente", "entregue", "avaliado"]), grade, maxGrade: z.number(), submittedAt: z.string().nullable(), teacherFeedback: text.nullable() })).max(300),
  attendanceRecords: z.array(z.object({ date: z.string(), status: z.enum(["presente", "ausente"]), subject: text.nullable(), note: text.nullable() })).max(1000),
  engagementRecords: z.array(z.object({ date: z.string(), score: z.number().min(0).max(100).nullable(), subject: text.nullable(), note: text.nullable() })).max(1000),
  announcements: z.array(z.object({ title: text, content: text, date: z.string() })).max(30), coverageNote: text,
});
const base = {
  mode: z.enum(["summary", "chat"]), question: z.string().trim().min(1).max(2000).optional(),
  history: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(4000) })).max(12).optional(),
};
// Both modes require a verified user JWT. General chat never accepts academic data or IDs.
export const requestSchema = z.discriminatedUnion("source", [
  z.object({ ...base, source: z.literal("real"), studentId: z.string().uuid(), periodId: z.string().uuid() }).strict(),
  z.object({ source: z.literal("general"), mode: z.literal("chat"), question: z.string().trim().min(1).max(2000), history: base.history }).strict(),
]).refine(v => v.mode !== "chat" || !!v.question, "Pergunta obrigatória");
export const narrativeSchema = z.object({
  summary: z.string().trim().min(20).max(5000),
  strengths: z.array(z.string().trim().min(1).max(1000)).max(6),
  attentionPoints: z.array(z.string().trim().min(1).max(1000)).max(6),
  recommendations: z.array(z.string().trim().min(1).max(1000)).max(6),
});
export type AcademicContext = z.infer<typeof contextSchema>;
