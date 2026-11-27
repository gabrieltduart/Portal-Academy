import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FilePenLine, CircleAlert } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { canRegisterStudentRecords } from "@/lib/academicEntryApi";
import { ENTRY_LABELS } from "@/constants/academicFields";
import AcademicEntryForm from "@/components/forms/AcademicEntryForm";
import AcademicRecordStatus from "@/components/features/AcademicRecordStatus";
import type { AcademicEntryResult, EntryKind } from "@/types/academicEntry";
import type { StudentChoice, PeriodChoice, SofiaContext } from "@/types/sofia";

interface Props { student?: StudentChoice; period?: PeriodChoice; context?: SofiaContext; loading: boolean; onSaved: (result: AcademicEntryResult) => void; onView: (view: string) => void }
const KINDS: EntryKind[] = ["grade", "task", "attendance", "engagement", "period", "student"];
export default function AcademicRecords({ student, period, context, loading, onSaved, onView }: Props) {
  const { user } = useAuth();
  const [kind, setKind] = useState<EntryKind>("grade");
  const ownership = useQuery({ queryKey: ["record-ownership", user?.id, student?.id], queryFn: () => canRegisterStudentRecords(student!.id), enabled: !!user && !!student, retry: false });
  const activeKind = student && ownership.data ? kind : "student";
  if (loading || (student && ownership.isLoading)) return <p role="status" className="p-6 text-base">Verificando os registros e as permissões de cadastro…</p>;
  if (ownership.error) return <section className="space-y-4 rounded-3xl border border-border bg-card p-6"><p role="alert" className="flex items-center gap-2 text-base"><CircleAlert size={20} aria-hidden="true" />{ownership.error.message}</p><button type="button" className="sofia-secondary" onClick={() => void ownership.refetch()}>Tentar novamente</button></section>;
  return <div className="space-y-6">
    <section className="space-y-3 rounded-3xl border border-border bg-accent p-4 sm:p-6">
      <p className="flex items-center gap-2 text-base font-medium"><FilePenLine size={22} aria-hidden="true" />Cadastro acadêmico pessoal</p>
      <h2 className="font-heading text-2xl font-semibold">Organize tarefas, notas e presença</h2>
      <p className="text-base leading-relaxed">Insira informações reais que você recebeu da escola. Estes registros são identificados como inseridos pelo responsável, não como boletim oficial. Nenhuma informação é preenchida pela Sofia.</p>
      {student && !ownership.data && <p className="text-base leading-relaxed">Os registros de {student.name} são da escola e permanecem somente para consulta. Você pode cadastrar um aluno pessoal separado abaixo.</p>}
    </section>
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
      <div className="space-y-4">
        {student && ownership.data && <div className="space-y-2"><label htmlFor="academic-entry-kind" className="block text-base font-semibold">O que deseja cadastrar?</label><select id="academic-entry-kind" value={activeKind} onChange={e => setKind(e.target.value as EntryKind)} className="min-h-12 w-full rounded-xl border border-input bg-card px-4 py-3 text-base focus-visible:ring-2 focus-visible:ring-ring">{KINDS.map(value => <option key={value} value={value}>{ENTRY_LABELS[value]}</option>)}</select></div>}
        <AcademicEntryForm key={`${activeKind}-${student?.id}-${period?.id}`} kind={activeKind} studentId={student?.id} periodId={period?.id} range={period} onSaved={result => { if (activeKind === "student" || activeKind === "period") setKind("grade"); onSaved(result); }} />
      </div>
      <AcademicRecordStatus context={context} onView={onView} />
    </div>
  </div>;
}
