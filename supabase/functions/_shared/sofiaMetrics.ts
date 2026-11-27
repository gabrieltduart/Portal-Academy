import type { AcademicContext } from "./sofiaSchemas.ts";

export function schoolDay(date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const get = (type: string) => parts.find(part => part.type === type)!.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}
export function calculatedIndicators(context: AcademicContext) {
  const due = context.activities.filter(a => a.date <= schoolDay());
  const unknown = due.some(a => a.status !== "pendente" && !a.submittedAt);
  const onTime = due.filter(a => a.status !== "pendente" && a.submittedAt && schoolDay(new Date(a.submittedAt)) <= a.date).length;
  const scores = context.engagementRecords.flatMap(r => r.score === null ? [] : [r.score]);
  const absences = context.attendanceRecords.filter(r => r.status === "ausente");
  return {
    onTimePercent: !due.length || unknown ? null : Math.round(onTime / due.length * 100),
    activitiesDue: due.length, deliveriesOnTime: onTime, missingDeliveryDates: unknown,
    engagementScore: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null,
    engagementSamples: scores.length,
    recordedAbsences: context.attendanceRecords.length ? absences.length : null,
    distinctAbsenceDates: context.attendanceRecords.length ? [...new Set(absences.map(r => r.date))] : null,
  };
}
