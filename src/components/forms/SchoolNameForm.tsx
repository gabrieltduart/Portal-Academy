import { Building2, CircleAlert, RotateCcw, Save } from "lucide-react";
import { useSchoolNameSettings } from "@/hooks/useSchoolNameSettings";
import type { SchoolNameFormProps } from "@/types/schoolSettings";

export default function SchoolNameForm(props: SchoolNameFormProps) {
  const settings = useSchoolNameSettings(props);
  const { form, saving, failure } = settings;
  const error = form.formState.errors.name?.message;
  return <form noValidate onSubmit={settings.submit} className="school-card space-y-5 p-6 sm:p-8">
    <div className="space-y-2"><label htmlFor="school-name" className="block text-base font-semibold">Nome da escola</label><input id="school-name" autoComplete="organization" maxLength={120} className="school-field" {...form.register("name")} disabled={saving || props.role !== "admin"} aria-invalid={!!error} aria-describedby="school-name-help" /><p id="school-name-help" className="text-base leading-relaxed text-muted-foreground">Use de 2 a 120 caracteres. Digitar mostra uma prévia; salvar atualiza apenas esta escola.</p>{error && <p role="alert" className="flex items-start gap-2 text-base text-destructive"><CircleAlert size={20} className="shrink-0" aria-hidden="true" />{error}</p>}</div>
    <div className="space-y-3 rounded-xl border border-border bg-accent p-5"><p className="text-base font-medium">Prévia do nome</p><p className="flex items-start gap-3 break-words font-heading text-2xl font-semibold"><Building2 size={26} className="mt-1 shrink-0 text-primary" aria-hidden="true" /><span className="min-w-0">{settings.preview.trim() || props.school.name}</span></p></div>
    {failure && <p role="alert" className="flex items-start gap-2 rounded-xl border border-destructive/30 p-4 text-base text-destructive"><CircleAlert size={22} className="shrink-0" aria-hidden="true" />{failure.message}</p>}
    <p role="status" className="text-base leading-relaxed text-muted-foreground">{props.demo ? "Teste com nomes fictícios. Nenhuma alteração será enviada ao Cloud." : "Salvar altera a identificação da escola para seus integrantes, mantendo os alunos, turmas e permissões."}</p>
    <div className="flex flex-wrap gap-3 border-t border-border pt-5"><button type="submit" className="school-button" disabled={saving || !form.formState.isDirty || props.role !== "admin"}><Save size={18} aria-hidden="true" />{saving ? "Salvando…" : props.demo ? "Salvar nome de exemplo" : "Salvar nome da escola"}</button><button type="button" className="school-button-secondary" onClick={settings.discard} disabled={saving || !form.formState.isDirty}><RotateCcw size={18} aria-hidden="true" />Descartar edição</button></div>
  </form>;
}
