import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useSupportAccess } from "@/hooks/useSupportAccess";
import { useSupportInbox } from "@/hooks/useSupportInbox";
import SupportLoadState from "@/components/features/SupportLoadState";
import SupportContactDetails from "@/components/features/SupportContactDetails";
import SupportSlotForm from "@/components/forms/SupportSlotForm";
import SupportInbox from "@/components/features/SupportInbox";
import SupportAppointmentsList from "@/components/features/SupportAppointmentsList";

export default function SupportStaffWorkspace() {
  const access = useSupportAccess();
  const [selectedId, setSelectedId] = useState("");
  const contact = access.contacts.find(item => item.id === selectedId) || access.contacts[0];
  const inbox = useSupportInbox(contact?.id);
  return <div className="space-y-6">
    <section className="space-y-4 rounded-3xl border border-border bg-accent p-6 sm:p-8">
      <p className="flex items-center gap-2 text-base font-semibold"><ShieldCheck size={22} aria-hidden="true" />Área restrita à conta vinculada ao canal</p>
      <h2 className="font-heading text-2xl font-bold">Agenda e comunicação com as famílias</h2>
      <p className="text-base leading-relaxed">Publique horários, confirme pedidos e responda às conversas do seu canal. Cada profissional vê apenas os responsáveis que falaram diretamente com ele. Não registre prontuários neste portal.</p>
    </section>
    <SupportLoadState loading={access.isLoading} error={access.error} onRetry={() => { void access.refetch(); }} />
    {!access.isLoading && !access.error && !contact && <p className="rounded-2xl border border-border bg-card p-6 text-base leading-relaxed">Sua conta não está vinculada a um canal de atendimento. Somente a escola pode cadastrar e verificar canais de atendimento; a consulta de saúde exige autorização independente e fica em uma aba exclusiva.</p>}
    {contact && <>
      <section className="space-y-4 rounded-3xl border border-border bg-card p-4 sm:p-6">
        <label htmlFor="support-staff-channel" className="block text-base font-semibold">Seu canal de atendimento</label>
        <select id="support-staff-channel" value={contact.id} onChange={event => setSelectedId(event.target.value)} className="min-h-12 w-full rounded-xl border border-input bg-background p-3 text-base focus-visible:ring-2 focus-visible:ring-ring">{access.contacts.map(item => <option key={item.id} value={item.id}>{item.display_name} · {item.school_name}</option>)}</select>
        <SupportContactDetails contact={contact} />
      </section>
      <SupportLoadState loading={inbox.isLoading} error={inbox.error} onRetry={() => { void inbox.refetch(); }} />
      <div className="grid items-start gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2"><SupportSlotForm key={contact.id} contact={contact} /></div>
        <div className="min-w-0 space-y-6 lg:col-span-3">
          {!inbox.isLoading && !inbox.error && <SupportInbox key={contact.id} contact={contact} threads={inbox.data?.threads || []} />}
          <SupportAppointmentsList appointments={inbox.data?.appointments || []} staff loading={inbox.isLoading} error={inbox.error} onRetry={() => { void inbox.refetch(); }} />
        </div>
      </div>
    </>}
  </div>;
}
