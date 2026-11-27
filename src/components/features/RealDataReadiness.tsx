import { ShieldCheck, ClipboardList } from "lucide-react";

interface Props { hasStudent: boolean; onRetry: () => void }
export default function RealDataReadiness({ hasStudent, onRetry }: Props) {
  return <section aria-label="Preparação dos registros reais" className="grid items-start gap-6 lg:grid-cols-5">
    <div className="space-y-4 rounded-3xl border border-border bg-accent p-6 sm:p-8 lg:col-span-3">
      <p className="flex items-center gap-2 text-base font-semibold"><ShieldCheck size={22} aria-hidden="true" />Modo de registros reais</p>
      <h2 className="font-heading text-2xl font-bold">{hasStudent ? "Aluno vinculado; aguardando o período escolar" : "Prepare os registros autorizados para apresentar"}</h2>
      <p className="text-base leading-relaxed">{hasStudent ? "A sua conta já tem um aluno disponível, mas ainda não há um período acadêmico para consultar. As notas, tarefas e presenças precisam ser fornecidas pela escola." : "Esta conta ainda não tem um aluno vinculado. O portal não substitui dados ausentes por notas inventadas. A escola precisa disponibilizar o aluno e autorizar o acesso do responsável."}</p>
      <button type="button" className="sofia-primary" onClick={onRetry}>Verificar registros da minha conta</button>
      <p className="text-base leading-relaxed">A simulação continua opcional e identificada. Ela não comprova envio de mensagens, atendimento profissional nem resultados de um aluno real.</p>
    </div>
    <aside className="space-y-4 rounded-2xl border border-border bg-card p-6 lg:col-span-2">
      <h3 className="flex items-center gap-2 font-heading text-xl font-semibold"><ClipboardList size={22} aria-hidden="true" />O que preparar com a escola</h3>
      <ol className="list-decimal space-y-3 pl-5 text-base leading-relaxed">
        <li>Autorização do responsável e um nome abreviado para a apresentação.</li>
        <li>Período e notas por matéria, mantendo os valores e a escala originais.</li>
        <li>Tarefas, prazos e situação de entrega; aulas com presença ou ausência.</li>
        <li>Vínculo do aluno com a conta do responsável, configurado por uma pessoa autorizada no Cloud.</li>
      </ol>
      <p className="border-t border-border pt-4 text-base leading-relaxed">Não envie documentos, diagnósticos ou dados de saúde para compor a apresentação. A ficha de saúde permanece em uma área confidencial separada.</p>
    </aside>
  </section>;
}
