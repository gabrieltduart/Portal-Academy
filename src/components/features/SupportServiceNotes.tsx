import { ShieldCheck, CircleAlert } from "lucide-react";
import type { SupportKind } from "@/types/support";

interface Props { kind: SupportKind }
export default function SupportServiceNotes({ kind }: Props) {
  return <aside className="space-y-4 rounded-3xl border border-border bg-card p-4 sm:p-6">
    <h2 className="flex items-center gap-2 text-lg font-semibold"><ShieldCheck size={22} aria-hidden="true" />{kind === "psychology" ? "Antes de solicitar apoio" : "Como funciona o contato"}</h2>
    <p className="text-base leading-relaxed">{kind === "psychology" ? "Este canal serve para agendamento e informações administrativas. Não envie diagnósticos, laudos, documentos ou relatos clínicos. O profissional combinará um meio apropriado para a consulta." : "As mensagens são individuais entre sua conta e a pessoa selecionada. Outros pais não veem a conversa. Evite compartilhar dados de outros alunos."}</p>
    <p className="text-base leading-relaxed">{kind === "psychology" ? "As conversas deste canal não são enviadas à Sofia nem ficam disponíveis aos demais funcionários da escola. O envio não substitui uma consulta psicológica." : "Todos os horários usam o fuso de Brasília. Aguarde a confirmação e confira a modalidade e o local informados pela equipe."}</p>
    {kind === "psychology" && <div className="space-y-2 border-t border-border pt-4">
      <p className="flex items-center gap-2 text-base font-semibold"><CircleAlert size={20} aria-hidden="true" />Não é um serviço de emergência</p>
      <p className="text-base leading-relaxed">Em risco imediato, procure uma emergência ou ligue para o SAMU, 192. Para apoio emocional no Brasil, o CVV atende pelo 188. Não aguarde uma resposta neste portal em uma urgência.</p>
    </div>}
  </aside>;
}
