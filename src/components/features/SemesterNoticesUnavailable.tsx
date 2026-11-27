import { Mail, MessageCircle } from "lucide-react";

export default function SemesterNoticesUnavailable() {
  return <section className="space-y-5 rounded-3xl border border-border bg-card p-6 sm:p-8">
    <p className="text-base font-semibold">Avisos semestrais · envio real ainda não ativado</p><h2 className="font-heading text-2xl font-bold">E-mail e WhatsApp para o responsável</h2>
    <p className="max-w-3xl text-base leading-relaxed">A apresentação permite visualizar os resultados e simular os dois canais. Fora desse modo, não há disparos automáticos configurados nem confirmações de entrega.</p>
    <div className="grid gap-4 md:grid-cols-2"><article className="space-y-3 rounded-xl bg-accent p-4"><h3 className="flex items-center gap-2 text-lg font-semibold"><Mail size={22} aria-hidden="true" />E-mail</h3><p className="text-base leading-relaxed">Requer Resend, chave de API e remetente verificado.</p></article><article className="space-y-3 rounded-xl bg-muted p-4"><h3 className="flex items-center gap-2 text-lg font-semibold"><MessageCircle size={22} aria-hidden="true" />WhatsApp</h3><p className="text-base leading-relaxed">Requer Twilio, número habilitado e modelo de mensagem aprovado.</p></article></div>
    <p className="text-base leading-relaxed">Também são necessários aluno real vinculado, destinatários autorizados e um agendamento seguro no servidor. Não envie senhas ou credenciais pelo chat.</p>
  </section>;
}
