import { useState } from "react";
import { CalendarDays, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { PRESENTATION_CONTACTS } from "@/constants/presentation";
import PresentationBookingForm from "@/components/forms/PresentationBookingForm";
import PresentationConversation from "@/components/features/PresentationConversation";
import PresentationAppointments from "@/components/features/PresentationAppointments";
import type { SupportKind } from "@/types/support";

interface Props { kind: SupportKind; initialMode?: "booking" | "message" }
export default function PresentationSupportWorkspace({ kind, initialMode = "booking" }: Props) {
  const [mode, setMode] = useState<"booking" | "message">(initialMode);
  const contact = PRESENTATION_CONTACTS[kind];
  return <div className="space-y-6">
    <section className="space-y-3 rounded-3xl border border-border bg-accent p-6 sm:p-8"><p className="text-base font-semibold">Contato fictício · sem envio externo</p><h2 className="font-heading text-2xl font-bold">{kind === "psychology" ? "Teste o fluxo de atendimento psicológico" : "Teste a conexão entre família e escola"}</h2><p className="max-w-3xl text-base leading-relaxed">Escolha um horário, envie uma mensagem e use a Área da equipe para simular a confirmação ou a resposta. Nenhum atendimento profissional é realizado nesta apresentação.</p></section>
    <div className="grid items-start gap-6 lg:grid-cols-5">
      <aside className="space-y-4 rounded-3xl border border-border bg-card p-6 lg:col-span-2"><p className="text-base font-semibold">Personagem de demonstração</p><h3 className="font-heading text-xl font-semibold">{contact.name}</h3><p className="text-base font-medium">{contact.role}</p><p className="text-base leading-relaxed">{contact.description}</p><p className="rounded-xl bg-muted p-4 text-base leading-relaxed">No modo real, somente canais aprovados pela escola podem atender. A Sofia não substitui um psicólogo.</p></aside>
      <div className="min-w-0 space-y-6 lg:col-span-3">
        <section className="space-y-5 rounded-3xl border border-border bg-card p-4 sm:p-6"><div className="flex flex-wrap gap-3" aria-label="Tipo de contato simulado"><button type="button" aria-pressed={mode === "booking"} className={cn("sofia-secondary flex-1", mode === "booking" && "bg-accent ring-1 ring-ring")} onClick={() => setMode("booking")}><CalendarDays size={20} aria-hidden="true" />{kind === "psychology" ? "Atendimento" : "Reunião"}</button><button type="button" aria-pressed={mode === "message"} className={cn("sofia-secondary flex-1", mode === "message" && "bg-accent ring-1 ring-ring")} onClick={() => setMode("message")}><MessageCircle size={20} aria-hidden="true" />Mensagens</button></div>
          {mode === "booking" ? <PresentationBookingForm kind={kind} /> : <PresentationConversation kind={kind} />}
        </section><PresentationAppointments kind={kind} />
      </div>
    </div>
  </div>;
}
