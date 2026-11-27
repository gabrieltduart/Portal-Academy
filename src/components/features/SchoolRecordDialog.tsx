import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import SchoolRecordForm from "@/components/forms/SchoolRecordForm";
import type { SchoolEditorState, SchoolView, RecordKind } from "@/types/schoolai";
interface Props { editor: SchoolEditorState; view: SchoolView; onClose: () => void }
const LABELS: Record<RecordKind, string> = { classes: "Turma", students: "Aluno", members: "Vínculo de conta", grades: "Nota", attendance: "Frequência", tasks: "Tarefa / prova", notices: "Comunicado", finance: "Lançamento financeiro", submissions: "Resposta à atividade" };
export default function SchoolRecordDialog({ editor, view, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { dialog.current?.showModal(); }, []);
  return <dialog ref={dialog} onCancel={event => { if (view.saving) event.preventDefault(); else onClose(); }} aria-labelledby="school-editor-title" className="escolaai academy-portal m-auto max-h-[90dvh] w-[calc(100%_-_32px)] max-w-xl overflow-y-auto rounded-2xl border border-border bg-card p-5 text-foreground shadow-xl backdrop:bg-foreground/40 sm:p-7"><header className="mb-5 flex items-center justify-between gap-4"><h2 id="school-editor-title" className="font-heading text-xl font-semibold">{editor.record ? "Editar" : "Adicionar"} · {LABELS[editor.kind]}</h2><button type="button" className="school-button-secondary h-11 w-11 shrink-0 p-0" onClick={onClose} disabled={view.saving} aria-label="Fechar formulário"><X size={20} /></button></header><SchoolRecordForm key={`${editor.kind}-${editor.record?.id || "new"}`} editor={editor} view={view} onClose={onClose} /></dialog>;
}
