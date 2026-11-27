import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { schoolDate } from "@/lib/schoolaiFormat";
import type { SchoolView } from "@/types/schoolai";
interface Props { view: SchoolView; search: string }
export default function SchoolUpcomingTasks({ view, search }: Props) {
  const tasks = [...view.data.tasks].filter(task => task.due_date >= new Date().toISOString().slice(0, 10)).sort((a, b) => a.due_date.localeCompare(b.due_date)).slice(0, 4);
  return <section className="school-card space-y-4"><div className="flex items-center justify-between gap-2"><h3 className="font-heading text-lg font-semibold">No radar da semana</h3><CalendarDays className="text-primary" size={20} /></div>{tasks.length ? <div className="divide-y divide-border">{tasks.map(task => <Link key={task.id} to={`${view.demo ? "/demonstracao" : "/painel"}/tarefas${search}`} className="flex min-h-16 items-start justify-between gap-4 rounded-lg py-4 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"><div><p className="text-sm font-semibold">{task.title}</p><p className="mt-1 text-xs text-muted-foreground">{task.subject} · {schoolDate(task.due_date)}</p></div><ArrowUpRight size={17} className="shrink-0 text-primary" /></Link>)}</div> : <p className="rounded-xl bg-background p-4 text-base leading-relaxed text-muted-foreground">Nenhuma atividade futura publicada para o seu acesso.</p>}<Link className="school-nav-link font-semibold text-primary" to={`${view.demo ? "/demonstracao" : "/painel"}/tarefas${search}`}>Ver todas as atividades <ArrowUpRight className="ml-2" size={16} /></Link></section>;
}
