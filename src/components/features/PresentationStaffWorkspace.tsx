import { useState } from "react";
import { PRESENTATION_CONTACTS } from "@/constants/presentation";
import PresentationConversation from "@/components/features/PresentationConversation";
import PresentationAppointments from "@/components/features/PresentationAppointments";
import PresentationSlotForm from "@/components/forms/PresentationSlotForm";
import type { SupportKind } from "@/types/support";

export default function PresentationStaffWorkspace() {
  const [kind, setKind] = useState<SupportKind>("school");
  return <div className="space-y-6">
    <section className="space-y-4 rounded-3xl border border-border bg-accent p-6 sm:p-8"><p className="text-base font-semibold">Visão da equipe · somente simulação</p><h2 className="font-heading text-2xl font-bold">Mostre os dois lados da comunicação</h2><p className="max-w-3xl text-base leading-relaxed">Confirme pedidos, publique horários e responda como um personagem da equipe. Volte à aba da família para conferir o resultado. Este modo não concede permissões sobre alunos, mensagens ou fichas reais.</p></section>
    <section className="space-y-3 rounded-2xl border border-border bg-card p-4 sm:p-6"><label htmlFor="presentation-staff-kind" className="block text-base font-semibold">Canal fictício para testar</label><select id="presentation-staff-kind" value={kind} onChange={event => setKind(event.target.value === "psychology" ? "psychology" : "school")} className="min-h-12 w-full rounded-xl border border-input bg-background p-3 text-base focus-visible:ring-2 focus-visible:ring-ring"><option value="school">Contato com a escola</option><option value="psychology">Atendimento psicológico</option></select><p className="text-base font-medium">{PRESENTATION_CONTACTS[kind].name}</p></section>
    <div className="grid items-start gap-6 lg:grid-cols-5"><div className="space-y-6 lg:col-span-2"><PresentationSlotForm key={kind} kind={kind} /><PresentationAppointments kind={kind} staff /></div><div className="min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-6 lg:col-span-3"><PresentationConversation key={kind} kind={kind} staff /></div></div>
  </div>;
}
