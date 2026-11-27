import { BookOpen, ClipboardList, CalendarCheck, ShieldCheck } from "lucide-react";
import type { SofiaContext } from "@/types/sofia";

interface Props { context?: SofiaContext; onView: (view: string) => void }
export default function AcademicRecordStatus({ context, onView }: Props) {
  const sections = [
    { view: "subjects", label: "Notas por matéria", count: context?.subjects.filter(s => s.grade !== null).length, Icon: BookOpen },
    { view: "tasks", label: "Tarefas e provas", count: context?.activities.length, Icon: ClipboardList },
    { view: "attendance", label: "Aulas registradas", count: context?.attendanceRecords.length, Icon: CalendarCheck },
  ];
  return <aside className="space-y-5 rounded-3xl border border-border bg-accent p-4 sm:p-6">
    <h2 className="font-heading text-xl font-semibold">Seus registros no período</h2>
    <p className="text-base leading-relaxed">{context ? context.period : "Comece pelo cadastro do aluno e de um período escolar."}</p>
    <div className="divide-y divide-border">{sections.map(({ view, label, count, Icon }) => <div key={view} className="flex items-center justify-between gap-4 py-4">
      <div className="space-y-2"><p className="flex items-center gap-2 text-base font-medium"><Icon size={20} aria-hidden="true" />{label}</p><p className="text-2xl font-semibold">{count === undefined ? "Aguardando cadastro" : count}</p></div>
      <button type="button" onClick={() => onView(view)} disabled={!context} className="sofia-secondary">Ver</button>
    </div>)}</div>
    <p className="flex items-start gap-2 text-base leading-relaxed"><ShieldCheck size={22} className="mt-1 shrink-0" aria-hidden="true" />O cadastro pessoal não dá acesso a alunos de outras famílias e não altera registros oficiais da escola.</p>
  </aside>;
}
