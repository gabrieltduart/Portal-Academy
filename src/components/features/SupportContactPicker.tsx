import { UserRound, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";
import { SUPPORT_ROLE_LABELS } from "@/lib/supportFormatting";
import SupportLoadState from "@/components/features/SupportLoadState";
import SupportSchedulingHelp from "@/components/features/SupportSchedulingHelp";
import type { SupportContact, SupportKind } from "@/types/support";

interface Props { kind: SupportKind; pedagogicalOnly?: boolean; contacts: SupportContact[]; selectedId?: string; loading: boolean; error: Error | null; onSelect: (id: string) => void; onRetry: () => void }
export default function SupportContactPicker({ kind, pedagogicalOnly = false, contacts, selectedId, loading, error, onSelect, onRetry }: Props) {
  const { name } = usePlatformBrand();
  return <section className="space-y-4 rounded-3xl border border-border bg-card p-4 sm:p-6">
    <h2 className="font-heading text-xl font-semibold">{kind === "psychology" ? "Profissionais verificados" : pedagogicalOnly ? "Equipe pedagógica" : "Canais da escola"}</h2>
    <SupportLoadState loading={loading} error={error} onRetry={onRetry} />
    {!loading && !error && !contacts.length && <div className="space-y-3 rounded-2xl border border-dashed border-border bg-background p-5">
      <UserRound size={28} aria-hidden="true" />
      <h3 className="text-lg font-semibold">{kind === "psychology" ? "Nenhum psicólogo disponível ainda" : pedagogicalOnly ? "Nenhum canal pedagógico ativo ainda" : "A escola ainda não ativou seus canais"}</h3>
      <p className="text-base leading-relaxed">{kind === "psychology" ? "A escola deve vincular uma conta profissional, conferir o CRP e publicar horários. Não exibimos profissionais fictícios nem simulamos atendimento." : `Solicite à coordenação que vincule as contas de professores ou secretaria no ${name}. Mensagens só podem ser enviadas a canais reais e verificados.`}</p>
      <button type="button" className="sofia-secondary w-full" onClick={onRetry}>Atualizar canais</button>
    </div>}
    {!loading && !error && !contacts.length && <SupportSchedulingHelp psychology={kind === "psychology"} />}
    <div className="space-y-3">{contacts.map(contact => <button type="button" key={contact.id} aria-pressed={contact.id === selectedId} onClick={() => onSelect(contact.id)} className={cn("flex min-h-11 w-full items-center justify-between gap-3 rounded-2xl border border-border p-4 text-left transition-transform duration-200 hover:-translate-y-0.5 hover:bg-accent active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", contact.id === selectedId ? "bg-accent ring-1 ring-ring" : "bg-card")}>
      <span className="space-y-1"><span className="block text-base font-semibold">{contact.display_name}</span><span className="block text-base">{SUPPORT_ROLE_LABELS[contact.role]}</span><span className="block text-base leading-relaxed">{contact.school_name}</span></span><ChevronRight size={20} className="shrink-0" aria-hidden="true" />
    </button>)}</div>
    {!!contacts.length && <p className="text-base leading-relaxed">Escolha a escola e a pessoa com quem deseja falar. Estes canais não estão associados ao aluno fictício do painel.</p>}
  </section>;
}
