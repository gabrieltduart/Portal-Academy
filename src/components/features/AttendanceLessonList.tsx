import { CalendarCheck, CircleAlert } from "lucide-react";
import { formatSchoolDate } from "@/lib/journeyMetrics";
import type { SofiaContext } from "@/types/sofia";

export default function AttendanceLessonList({ context }: { context: SofiaContext }) {
  const records = [...context.attendanceRecords].sort((a, b) => b.date.localeCompare(a.date));
  if (!records.length) return null;
  return <details className="rounded-2xl border border-border bg-card">
    <summary className="min-h-12 cursor-pointer rounded-2xl px-4 py-3 text-base font-semibold hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring">Ver aulas, presenças e ausências ({records.length} registros)</summary>
    <ul className="max-h-[480px] space-y-3 overflow-y-auto p-4">{records.map((record, index) => <li key={`${record.date}-${record.subject}-${index}`} className="space-y-2 rounded-xl bg-muted p-4">
      <p className="flex items-center gap-2 text-base font-semibold">{record.status === "presente" ? <CalendarCheck size={20} aria-hidden="true" /> : <CircleAlert size={20} aria-hidden="true" />}{record.status === "presente" ? "Presente" : "Ausente"} · {formatSchoolDate(record.date)}</p>
      <p className="text-base">{record.subject || "Registro geral"}</p>
      {record.note && <p className="text-base leading-relaxed">{record.note}</p>}
    </li>)}</ul>
  </details>;
}
