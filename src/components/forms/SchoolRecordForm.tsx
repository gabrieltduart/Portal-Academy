import { useId, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, Save } from "lucide-react";
import { schoolRecordFields } from "@/lib/schoolaiFields";
import { schoolRecordSchema } from "@/lib/schoolaiSchemas";
import SchoolRecordField from "@/components/forms/SchoolRecordField";
import type { SchoolEditorState, SchoolView } from "@/types/schoolai";
interface Props { editor: SchoolEditorState; view: SchoolView; onClose: () => void }
export default function SchoolRecordForm({ editor, view, onClose }: Props) {
  const fields = useMemo(() => schoolRecordFields(editor.kind, view.data), [editor.kind, view.data]);
  const existing = (editor.record || editor.initialValues || {}) as unknown as Record<string, unknown>;
  const defaults = Object.fromEntries(fields.map(field => [field.name, existing[field.name] == null ? field.defaultValue || "" : String(existing[field.name])]));
  const form = useForm<Record<string, string>>({ resolver: zodResolver(schoolRecordSchema(fields)), defaultValues: defaults });
  const [error, setError] = useState("");
  const prefix = useId();
  const unavailable = fields.some(field => field.type === "select" && !field.optional && !field.options?.length);
  const submit = form.handleSubmit(values => { setError(""); return view.save({ kind: editor.kind, values, id: editor.record?.id }).then(onClose).catch((failure: unknown) => setError(failure instanceof Error ? failure.message : "Não foi possível salvar.")); });
  return <form onSubmit={submit} noValidate className="space-y-5"><p className="text-sm leading-relaxed text-muted-foreground">{view.demo ? "Use somente informações fictícias. As alterações ficam nesta sessão de demonstração." : "O registro será salvo apenas nesta escola e respeitará as permissões de sua conta."}</p>{editor.kind === "members" && <p className="rounded-xl bg-accent p-3 text-base leading-relaxed">A pessoa precisa criar e confirmar sua própria conta antes do vínculo. Escolher um perfil na tela de login não concede permissões.</p>}{unavailable && <p className="school-warning rounded-xl p-3 text-base">Cadastre e vincule os dados necessários antes de continuar: turma, aluno ou atividade.</p>}<fieldset disabled={form.formState.isSubmitting || view.saving} className="space-y-4">{fields.map(field => <SchoolRecordField key={field.name} field={field} prefix={prefix} register={form.register} error={form.formState.errors[field.name]?.message} />)}</fieldset>{error && <p role="alert" className="flex items-start gap-2 rounded-xl bg-accent p-3 text-base text-destructive"><CircleAlert size={20} className="shrink-0" />{error}</p>}<div className="flex justify-end gap-3 border-t border-border pt-4"><button type="button" className="school-button-secondary" disabled={view.saving} onClick={onClose}>Cancelar</button><button type="submit" className="school-button" disabled={unavailable || view.saving || form.formState.isSubmitting}><Save size={18} />{form.formState.isSubmitting ? "Salvando…" : view.demo ? "Salvar exemplo" : "Salvar registro"}</button></div></form>;
}
