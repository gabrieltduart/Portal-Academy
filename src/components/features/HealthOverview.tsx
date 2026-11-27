import { HeartPulse, LockKeyhole, ShieldCheck } from "lucide-react";

export default function HealthOverview() {
  return <section className="overflow-hidden rounded-3xl border border-border bg-accent p-6 sm:p-8">
    <div className="flex flex-wrap items-start justify-between gap-5">
      <div className="max-w-2xl space-y-3">
        <p className="flex items-center gap-2 text-base font-semibold"><HeartPulse size={24} aria-hidden="true" />Cuidado, inclusão e segurança</p>
        <h2 className="font-heading text-2xl font-bold sm:text-3xl">Informações de saúde e suporte escolar</h2>
        <p className="text-base leading-relaxed">Ajude-nos a cuidar bem de seu filho. Registre somente as informações necessárias para o suporte na escola. O preenchimento é opcional e não altera o acesso ao painel.</p>
      </div>
      <span className="flex items-center gap-2 rounded-xl border border-border bg-card p-3 text-base font-medium"><LockKeyhole size={20} aria-hidden="true" />Ficha confidencial</span>
    </div>
    <div className="mt-6 flex items-start gap-3 border-t border-border pt-4 text-base leading-relaxed"><ShieldCheck size={22} className="mt-1 shrink-0" aria-hidden="true" /><p>Sua ficha é acessível apenas à sua conta. Se você autorizar o compartilhamento, profissionais pedagógicos e de saúde aprovados pela escola especificamente para este aluno também poderão consultá-la. Outros responsáveis, a Sofia e os canais de mensagens não recebem estes dados.</p></div>
  </section>;
}
