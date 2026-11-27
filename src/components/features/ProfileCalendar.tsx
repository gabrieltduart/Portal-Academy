import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { calendarDays, localDateKey } from "@/lib/profileCalendar";
import { schoolDate } from "@/lib/schoolaiFormat";
import type { SchoolTask } from "@/types/schoolai";
interface Props { tasks: SchoolTask[] }
export default function ProfileCalendar({ tasks }: Props) {
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selected, setSelected] = useState(() => localDateKey(new Date()));
  const days = useMemo(() => calendarDays(month), [month]);
  const events = useMemo(() => new Set(tasks.map(task => task.due_date)), [tasks]);
  const entries = tasks.filter(task => task.due_date === selected);
  return <section className="school-card min-w-0 space-y-4 p-5 sm:p-6" aria-labelledby="profile-calendar-title"><h2 id="profile-calendar-title" className="flex items-center gap-3 text-xl font-semibold"><CalendarDays size={25} />Calendário escolar</h2><div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-background px-1"><button type="button" aria-label="Mês anterior" className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-accent" onClick={() => setMonth(current => new Date(current.getFullYear(), current.getMonth() - 1, 1))}><ChevronLeft size={22} /></button><p aria-live="polite" className="text-center text-base font-semibold capitalize">{month.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}</p><button type="button" aria-label="Próximo mês" className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-accent" onClick={() => setMonth(current => new Date(current.getFullYear(), current.getMonth() + 1, 1))}><ChevronRight size={22} /></button></div><div className="overflow-x-auto"><div className="grid min-w-[308px] grid-cols-7 gap-y-1">{["D", "S", "T", "Q", "Q", "S", "S"].map((day, index) => <span key={index} className="py-1 text-center text-base text-muted-foreground" aria-hidden="true">{day}</span>)}{days.map(day => {
    const key = localDateKey(day);
    return <button key={key} type="button" aria-pressed={selected === key} aria-label={`${schoolDate(key)}${events.has(key) ? ", atividades publicadas" : ""}`} onClick={() => setSelected(key)} className={`profile-calendar-day ${day.getMonth() !== month.getMonth() ? "text-muted-foreground" : ""}`}><span>{day.getDate()}</span>{events.has(key) && <span className="profile-calendar-dot" aria-hidden="true" />}</button>;
  })}</div></div><p className="flex items-center gap-2 text-base text-muted-foreground"><span className="profile-calendar-dot" aria-hidden="true" />Tarefas, provas e projetos</p><div className="space-y-2 border-t border-border pt-4" aria-live="polite"><p className="text-base font-semibold">{schoolDate(selected)}</p>{entries.length ? entries.map(task => <p key={task.id} className="rounded-lg bg-accent p-3 text-base"><strong>{task.title}</strong><br /><span className="text-muted-foreground">{task.subject} · {task.type}</span></p>) : <p className="text-base leading-relaxed text-muted-foreground">Nenhuma atividade publicada para esta data. Horários de aula devem ser confirmados com a escola.</p>}</div></section>;
}
