import type { z } from "zod";
import type { journeySchema } from "@/lib/journeySchemas";
import type { SofiaReport, Student } from "@/types";

export type SofiaContext = z.infer<typeof journeySchema>;
export type SofiaStudent = Omit<Student, "overallAverage" | "attendance"> & { overallAverage: number | null; attendance: number | null };
export type SofiaResponseMode = "ai" | "basic";
export interface SofiaMessage { id: string; from: "user" | "sofia"; text: string; time: string; responseMode?: SofiaResponseMode }
export type SofiaNarrative = Pick<SofiaReport, "summary" | "strengths" | "attentionPoints" | "recommendations">;
interface RequestBase { mode: "summary" | "chat"; question?: string; history?: { role: "user" | "assistant"; content: string }[] }
export type SofiaChatScope = { source: "real"; studentId: string; periodId: string } | { source: "general" };
export type SofiaRequest = (RequestBase & { source: "real"; studentId: string; periodId: string }) | { source: "general"; mode: "chat"; question: string; history?: RequestBase["history"] };
export interface SofiaResponse { reply?: string; narrative?: SofiaNarrative; responseMode?: SofiaResponseMode; serviceNotice?: string }
export interface StudentChoice { id: string; name: string; grade: string; className: string; schoolName: string | null }
export interface PeriodChoice { id: string; label: string; kind: "month" | "quarter"; start: string; end: string }
export interface JourneySelection { student: SofiaStudent; context: SofiaContext; periodId: string }
