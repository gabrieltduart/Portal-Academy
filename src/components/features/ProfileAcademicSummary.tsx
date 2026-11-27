import { BookOpen, CalendarCheck } from "lucide-react";
import { gradeLabel } from "@/lib/schoolaiFormat";
import type { SchoolView } from "@/types/schoolai";
interface Props { view: SchoolView }
export default function ProfileAcademicSummary({ view }: Props) {
  const { grades, attendance } = view.data;
  const average = grades.length ? gradeLabel(grades.reduce((sum, grade) => sum + Number(grade.score), 0) / grades.length) : "—";
  const present = attendance.filter(item => item.status === "presente").length;
  return <section className="school-card space-y-5 p-6"><h2 className="text-xl font-semibold">Meu acompanhamento{view.role === "family" ? " em família" : ""}</h2><div className="grid grid-cols-2 gap-4"><div className="space-y-2 border-r border-border pr-3"><BookOpen className="text-primary" size={24} aria-hidden="true" /><p className="text-3xl font-bold text-primary">{average}<span className="ml-1 text-base font-normal text-muted-foreground">/ 10</span></p><p className="text-base">Média das notas</p></div><div className="space-y-2"><CalendarCheck className="text-primary" size={24} aria-hidden="true" /><p className="text-3xl font-bold">{attendance.length ? `${Math.round(present / attendance.length * 100)}%` : "—"}</p><p className="text-base">Presenças registradas</p></div></div><p className="text-base leading-relaxed text-muted-foreground">{grades.length} notas e {attendance.length} registros de aula disponíveis. Este recorte não substitui o boletim oficial nem determina aprovação.</p></section>;
}
