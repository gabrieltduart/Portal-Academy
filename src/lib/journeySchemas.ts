import { z } from "zod";

const text = z.string().max(3000);
const grade = z.number().min(0).max(10).nullable();
export const journeySchema = z.object({
  source: z.enum(["demonstration", "real"]), recordOrigin: z.enum(["school", "guardian"]).optional(), schoolName: text.nullable(), period: text,
  periodRange: z.object({ start: z.string(), end: z.string(), kind: z.enum(["month", "quarter"]) }),
  student: z.object({ firstName: text, grade: text, className: text, overallAverage: grade, attendance: z.number().min(0).max(100).nullable() }),
  approvalAverage: z.number().min(0).max(10),
  subjects: z.array(z.object({ name: text, grade, previousGrade: grade, trend: z.enum(["up", "down", "stable", "unknown"]), teacher: text.nullable(), teacherNote: text.nullable() })),
  activities: z.array(z.object({ title: text, subject: text, type: z.enum(["prova", "trabalho", "exercício", "projeto"]), date: z.string(), status: z.enum(["pendente", "entregue", "avaliado"]), grade, maxGrade: z.number(), submittedAt: z.string().nullable(), teacherFeedback: text.nullable() })),
  attendanceRecords: z.array(z.object({ date: z.string(), status: z.enum(["presente", "ausente"]), subject: text.nullable(), note: text.nullable() })),
  engagementRecords: z.array(z.object({ date: z.string(), score: z.number().min(0).max(100).nullable(), subject: text.nullable(), note: text.nullable() })),
  announcements: z.array(z.object({ title: text, content: text, date: z.string() })),
  coverageNote: text,
});
