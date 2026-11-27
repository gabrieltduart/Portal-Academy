import { ShieldCheck, CircleAlert } from "lucide-react";

interface Props { loading: boolean; error?: Error | null; hasStudent: boolean; onRetry: () => void }
export default function JourneyEmptyState({ loading, error, hasStudent, onRetry }: Props) {
  return <section className="mx-auto max-w-3xl space-y-4 rounded-3xl border border-border bg-card p-6 sm:p-8">
    {error ? <CircleAlert size={32} aria-hidden="true" /> : <ShieldCheck size={32} aria-hidden="true" />}
    <h2 className="font-heading text-2xl font-semibold">{loading ? "Carregando registros escolares" : error ? "Não foi possível carregar a jornada" : hasStudent ? "Aguardando registros do período" : "Nenhum aluno vinculado"}</h2>
    <p role={error ? "alert" : loading ? "status" : undefined} className="text-base leading-relaxed">{loading ? "Verificando os alunos e os períodos disponíveis para sua conta…" : error ? error.message : hasStudent ? "Ainda não há um período disponível para este aluno. Solicite à escola as notas, tarefas e presenças autorizadas. Nenhum dado ausente será substituído por um exemplo." : "Solicite à escola o vínculo do aluno com esta conta de responsável. Esta aba mostra apenas registros reais autorizados. Exemplos só aparecem se você ativar a simulação explicitamente."}</p>
    {!loading && <button type="button" onClick={onRetry} className="sofia-secondary">Verificar novamente</button>}
  </section>;
}
