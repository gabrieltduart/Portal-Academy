import { useState } from "react";
import { Plus, Search } from "lucide-react";
import SchoolRecordTable from "@/components/features/SchoolRecordTable";
import SchoolTaskCard from "@/components/features/SchoolTaskCard";
import SchoolNoticeCard from "@/components/features/SchoolNoticeCard";
import SchoolFinanceSummary from "@/components/features/SchoolFinanceSummary";
import SchoolEmptyState from "@/components/features/SchoolEmptyState";
import type { RecordKind, SchoolView, SchoolEditorState } from "@/types/schoolai";
interface Props { kind: RecordKind; view: SchoolView; onEdit: (editor: SchoolEditorState) => void }
const ACTIONS: Partial<Record<RecordKind, string>> = { students: "Cadastrar aluno", members: "Vincular conta", classes: "Criar turma", grades: "Lançar nota", attendance: "Registrar presença", tasks: "Criar atividade", notices: "Novo comunicado", finance: "Novo lançamento" };
export default function SchoolRecordsWorkspace({ kind, view, onEdit }: Props) {
  const [search, setSearch] = useState("");
  const writable = view.role === "admin" || view.role === "teacher" && ["grades", "attendance", "tasks"].includes(kind);
  const match = (text: string) => text.toLocaleLowerCase("pt-BR").includes(search.toLocaleLowerCase("pt-BR"));
  const tasks = [...view.data.tasks].sort((a, b) => a.due_date.localeCompare(b.due_date)).filter(task => match(`${task.title} ${task.subject}`));
  const notices = [...view.data.notices].sort((a, b) => b.created_at.localeCompare(a.created_at)).filter(notice => match(`${notice.title} ${notice.content}`));
  return <div className="space-y-5">{kind === "finance" && <SchoolFinanceSummary records={view.data.finance} />}<div className="flex flex-wrap items-end justify-between gap-4"><div className="w-full max-w-md space-y-2"><label htmlFor="school-record-search" className="text-sm font-semibold">Buscar nesta aba</label><div className="relative"><Search className="absolute left-3 top-4 text-muted-foreground" size={18} aria-hidden="true" /><input id="school-record-search" value={search} onChange={event => setSearch(event.target.value)} className="school-field pl-10" placeholder="Nome, turma, disciplina ou período" type="search" /></div></div>{writable && ACTIONS[kind] && <button type="button" className="school-button" disabled={!view.school || view.saving} onClick={() => onEdit({ kind })}><Plus size={18} />{ACTIONS[kind]}</button>}</div>{kind === "tasks" ? tasks.length ? <div className="space-y-4">{tasks.map(task => <SchoolTaskCard key={task.id} task={task} view={view} onEdit={onEdit} />)}</div> : <SchoolEmptyState title={search ? "Nenhuma atividade encontrada" : "Nenhuma atividade publicada"} /> : kind === "notices" ? notices.length ? <div className="space-y-4">{notices.map(notice => <SchoolNoticeCard key={notice.id} notice={notice} view={view} onEdit={onEdit} />)}</div> : <SchoolEmptyState title="Nenhum comunicado disponível" /> : <SchoolRecordTable kind={kind} view={view} search={search} onEdit={onEdit} />}{kind === "grades" && <p className="rounded-xl bg-accent p-4 text-base leading-relaxed">Média de referência da escola: {view.school?.passing_grade ?? 7}. Os registros são notas por disciplina e período. A aprovação final também depende do regimento e da frequência, não apenas de uma nota.</p>}{kind === "attendance" && <p className="text-base leading-relaxed text-muted-foreground">A frequência considera somente as aulas registradas nesta aba. Ausências justificadas continuam identificadas como ausência; não são presenças automáticas.</p>}</div>;
}
