import type { SofiaContext } from "@/types/sofia";

export function schoolDay(date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const get = (type: string) => parts.find(part => part.type === type)!.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}
export function journeyMetrics(context: SofiaContext) {
  const today = schoolDay();
  const due = context.activities.filter(a => a.date <= today);
  const unknownSubmission = due.some(a => a.status !== "pendente" && !a.submittedAt);
  const onTimeCount = due.filter(a => a.status !== "pendente" && a.submittedAt && schoolDay(new Date(a.submittedAt)) <= a.date).length;
  const scores = context.engagementRecords.flatMap(r => r.score === null ? [] : [r.score]);
  return {
    onTime: !due.length || unknownSubmission ? null : Math.round(onTimeCount / due.length * 100),
    dueCount: due.length, onTimeCount,
    engagement: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null,
    engagementCount: scores.length,
    absences: context.attendanceRecords.filter(r => r.status === "ausente"),
    pending: context.activities.filter(a => a.status === "pendente"),
    upcoming: context.activities.filter(a => a.date >= today && a.status === "pendente"),
  };
}
export const formatScore = (value: number | null, suffix = "") => value === null ? "Não informado" : `${value.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}${suffix}`;
export const formatSchoolDate = (date: string) => {
  const value = date.includes("T") ? schoolDay(new Date(date)) : date;
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
};
