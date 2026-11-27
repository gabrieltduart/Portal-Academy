import { Link } from "react-router-dom";
import { ClipboardList } from "lucide-react";

interface Props { psychology: boolean }
export default function SupportSchedulingHelp({ psychology }: Props) {
  return <details className="rounded-xl border border-border bg-background p-4">
    <summary className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><ClipboardList size={20} className="shrink-0 text-primary" aria-hidden="true" />Como disponibilizar atendimentos</summary>
    <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-relaxed text-muted-foreground"><li>O operador da escola cadastra a conta profissional em Cloud → Dados → academy_support_contacts, com escola, nome, user_id e perfil {psychology ? "psychologist" : "coordinator ou teacher"}.{psychology && " Confira externamente o registro CRP."}</li><li>Somente após a verificação, o operador ativa o canal com verified e active. Escolher um perfil no login não concede essa autorização.</li><li>A pessoa vinculada acessa a área da equipe e publica horários. Depois, a família atualiza os canais e solicita um horário.</li></ol>
    <Link className="school-button-secondary mt-4" to="/equipe/comunicacao">Área da equipe · publicar horários</Link>
    <p className="mt-3 text-base leading-relaxed text-muted-foreground">A área da equipe é exclusiva da conta vinculada ao canal. Uma solicitação só é confirmada pelo profissional responsável.</p>
  </details>;
}
