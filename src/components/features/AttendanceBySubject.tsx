import { useMemo } from "react";
import { formatScore } from "@/lib/journeyMetrics";
import type { SofiaContext } from "@/types/sofia";

interface AttendanceCount { total: number; present: number }
export default function AttendanceBySubject({ context }: { context: SofiaContext }) {
  const subjects = useMemo(() => {
    const counts = new Map<string, AttendanceCount>();
    context.attendanceRecords.forEach(record => {
      const name = record.subject || "Registro geral";
      const count = counts.get(name) || { total: 0, present: 0 };
      counts.set(name, { total: count.total + 1, present: count.present + Number(record.status === "presente") });
    });
    return [...counts.entries()].sort(([a], [b]) => a.localeCompare(b, "pt-BR"));
  }, [context.attendanceRecords]);
  if (!subjects.length) return null;
  return <section className="space-y-3 border-t border-border pt-4">
    <h3 className="text-lg font-semibold">Presença por matéria nas aulas registradas</h3>
    <p className="text-base leading-relaxed">Cada registro representa uma aula. Estes percentuais não incluem aulas sem registro e não comprovam a frequência oficial completa.</p>
    <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{subjects.map(([name, counts]) => <div key={name} className="space-y-2 rounded-2xl border border-border bg-accent p-4">
      <dt className="text-base font-semibold">{name}</dt><dd className="font-heading text-2xl font-bold">{formatScore(counts.present / counts.total * 100, "%")}</dd>
      <dd className="text-base">{counts.present} presença(s) · {counts.total - counts.present} ausência(s) · {counts.total} aula(s)</dd>
    </div>)}</dl>
  </section>;
}
