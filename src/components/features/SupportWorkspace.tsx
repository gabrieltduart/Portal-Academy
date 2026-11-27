import { useState } from "react";
import { CalendarDays, MessageCircle } from "lucide-react";
import { useSupportDirectory } from "@/hooks/useSupportDirectory";
import SupportOverview from "@/components/features/SupportOverview";
import SupportContactPicker from "@/components/features/SupportContactPicker";
import SupportServiceNotes from "@/components/features/SupportServiceNotes";
import SupportInteraction from "@/components/features/SupportInteraction";
import SupportHistory from "@/components/features/SupportHistory";
import type { SupportKind } from "@/types/support";

interface Props { kind: SupportKind; initialMode?: "booking" | "message"; pedagogicalOnly?: boolean }
export default function SupportWorkspace({ kind, initialMode = "booking", pedagogicalOnly = false }: Props) {
  const directory = useSupportDirectory(kind, pedagogicalOnly);
  const [selectedId, setSelectedId] = useState("");
  const contact = directory.contacts.find(item => item.id === selectedId) || directory.contacts[0];
  return <div className="space-y-6">
    <SupportOverview kind={kind} pedagogicalOnly={pedagogicalOnly} />
    <div className="grid items-start gap-6 lg:grid-cols-5">
      <aside className="space-y-6 lg:col-span-2">
        <SupportContactPicker kind={kind} pedagogicalOnly={pedagogicalOnly} contacts={directory.contacts} selectedId={contact?.id} loading={directory.isLoading} error={directory.error} onSelect={setSelectedId} onRetry={() => { void directory.refetch(); }} />
        <SupportServiceNotes kind={kind} />
      </aside>
      <div className="min-w-0 space-y-6 lg:col-span-3">
        {contact ? <SupportInteraction key={`${contact.id}-${initialMode}`} contact={contact} initialMode={initialMode} /> : <section className="space-y-5 rounded-3xl border border-border bg-card p-6 sm:p-8">
          <p className="text-base font-semibold">Seu contato começa aqui</p>
          <h2 className="font-heading text-2xl font-bold">{kind === "psychology" ? "Apoio real, com um profissional real" : "Um canal direto com a escola"}</h2>
          <p className="text-base leading-relaxed">Assim que a escola ativar um canal verificado, você poderá selecionar a pessoa responsável e usar estas opções:</p>
          <div className="space-y-4 border-t border-border pt-5"><p className="flex items-start gap-3 text-base leading-relaxed"><CalendarDays size={24} className="shrink-0" aria-hidden="true" /><span><strong className="block">Solicitar um horário</strong>Escolha na agenda publicada e acompanhe a confirmação.</span></p><p className="flex items-start gap-3 text-base leading-relaxed"><MessageCircle size={24} className="shrink-0" aria-hidden="true" /><span><strong className="block">Conversar em particular</strong>Envie mensagens e receba respostas da pessoa selecionada.</span></p></div>
          <p className="rounded-xl bg-muted p-4 text-base leading-relaxed">O serviço aguarda canais reais. Nenhuma mensagem ou pedido é enviado enquanto não houver um destinatário ativo.</p>
        </section>}
        <SupportHistory kind={kind} pedagogicalOnly={pedagogicalOnly} />
      </div>
    </div>
  </div>;
}
