import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useHealthSheet } from "@/hooks/useHealthSheet";
import { getLinkedStudents } from "@/lib/parentApi";
import HealthOverview from "@/components/features/HealthOverview";
import HealthSheetForm from "@/components/forms/HealthSheetForm";
import HealthLoadState from "@/components/features/HealthLoadState";
import HealthFormPreview from "@/components/features/HealthFormPreview";

interface Props { studentId?: string; onStudentChange: (id: string) => void }
export default function HealthWorkspace({ studentId, onStudentChange }: Props) {
  const { user, recovering } = useAuth();
  const students = useQuery({ queryKey: ["linked-students", user?.id], queryFn: getLinkedStudents, enabled: !!user && !recovering, retry: false, refetchInterval: 60000 });
  const selected = students.data?.find(item => item.id === studentId) || students.data?.[0];
  const sheet = useHealthSheet(selected?.id);
  return <div className="space-y-6">
    <HealthOverview />
    <HealthLoadState loading={students.isLoading} error={students.error} onRetry={() => { void students.refetch(); }} />
    {!students.isLoading && !students.error && !selected && <>
      <section className="space-y-3 rounded-2xl border border-border bg-card p-6">
        <h3 className="font-heading text-xl font-semibold">Aguardando vínculo com um aluno real</h3>
        <p className="text-base leading-relaxed">Peça à escola que cadastre ou vincule o aluno à sua conta de responsável. Assim que esse vínculo estiver disponível, você poderá preencher condições e necessidades específicas, alergias, medicamentos e recursos de acessibilidade.</p>
        <p className="text-base leading-relaxed">A ficha é independente de períodos e notas. O aluno e as matérias fictícias do painel não podem receber informações de saúde.</p>
      </section>
      <HealthFormPreview />
    </>}
    {selected && !students.error && <>
      <section className="space-y-3 rounded-2xl border border-border bg-card p-4 sm:p-6">
        <label htmlFor="health-student" className="block text-base font-semibold">Aluno vinculado à sua conta</label>
        <select id="health-student" value={selected.id} disabled={sheet.isFetching} onChange={event => onStudentChange(event.target.value)} className="min-h-12 w-full rounded-xl border border-input bg-background p-3 text-base focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50">{students.data?.map(student => <option key={student.id} value={student.id}>{student.name} · {student.grade} · {student.schoolName || "Escola não informada"}</option>)}</select>
        <button type="button" className="sofia-secondary" disabled={sheet.isFetching} onClick={() => { void sheet.refetch(); }}>Recarregar ficha · descarta alterações não salvas</button>
      </section>
      <HealthLoadState loading={sheet.isFetching} error={sheet.error} onRetry={() => { void sheet.refetch(); }} />
      {!sheet.isFetching && !sheet.error && sheet.isSuccess && <HealthSheetForm key={`${selected.id}-${sheet.data?.updated_at || "new"}`} student={selected} sheet={sheet.data || null} />}
    </>}
  </div>;
}
