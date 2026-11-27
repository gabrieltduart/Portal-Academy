import { Bell, Pencil } from "lucide-react";
import { schoolDate } from "@/lib/schoolaiFormat";
import type { SchoolNotice, SchoolView, SchoolEditorState } from "@/types/schoolai";
interface Props { notice: SchoolNotice; view: SchoolView; onEdit: (editor: SchoolEditorState) => void }
export default function SchoolNoticeCard({ notice, view, onEdit }: Props) {
  return <article className="school-card space-y-4"><div className="flex items-start justify-between gap-4"><div className="flex items-start gap-3"><span className="rounded-xl bg-accent p-3 text-primary"><Bell size={21} /></span><div><p className="mb-1 text-xs text-muted-foreground">COMUNICADO DA ESCOLA · {schoolDate(notice.created_at)}</p><h3 className="font-heading text-xl font-semibold">{notice.title}</h3></div></div>{view.role === "admin" && <button type="button" className="school-button-secondary shrink-0 px-3" aria-label={`Editar comunicado ${notice.title}`} onClick={() => onEdit({ kind: "notices", record: notice })}><Pencil size={16} /><span className="hidden sm:inline">Editar</span></button>}</div><p className="whitespace-pre-wrap break-words text-base leading-relaxed text-muted-foreground">{notice.content}</p></article>;
}
