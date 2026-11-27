import type { PeriodChoice, StudentChoice } from "@/types/sofia";

interface Props { students: StudentChoice[]; periods: PeriodChoice[]; studentId?: string; periodId?: string; onChange: (key: string, value: string) => void }
export default function JourneySelectors({ students, periods, studentId, periodId, onChange }: Props) {
  return <div className="flex w-full flex-wrap gap-4 lg:w-auto">
    <div className="min-w-0 flex-1 space-y-1 lg:flex-none">
      <label htmlFor="journey-student" className="block text-base font-medium">Aluno do acompanhamento</label>
      <select id="journey-student" value={studentId || ""} disabled={!students.length} onChange={e => onChange("student", e.target.value)} className="min-h-11 w-full rounded-xl border border-input bg-card px-3 py-2 text-base hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
        {!students.length && <option value="">Nenhum aluno</option>}
        {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </div>
    <div className="min-w-0 flex-1 space-y-1 lg:flex-none">
      <label htmlFor="journey-period" className="block text-base font-medium">Período escolar disponível</label>
      <select id="journey-period" value={periodId || ""} disabled={!periods.length} onChange={e => onChange("period", e.target.value)} className="min-h-11 w-full rounded-xl border border-input bg-card px-3 py-2 text-base hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
        {!periods.length && <option value="">Sem período registrado</option>}
        {periods.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
      </select>
    </div>
  </div>;
}
