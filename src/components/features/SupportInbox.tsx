import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { supportDate } from "@/lib/supportFormatting";
import SupportConversation from "@/components/features/SupportConversation";
import type { SupportContact, SupportThread } from "@/types/support";

interface Props { contact: SupportContact; threads: SupportThread[] }
export default function SupportInbox({ contact, threads }: Props) {
  const [selectedId, setSelectedId] = useState("");
  const thread = threads.find(item => item.id === selectedId) || threads[0];
  return <section className="space-y-5 rounded-3xl border border-border bg-card p-4 sm:p-6">
    <h2 className="flex items-center gap-2 font-heading text-xl font-semibold"><MessageCircle size={22} aria-hidden="true" />Mensagens dos responsáveis</h2>
    {!threads.length ? <p className="rounded-xl bg-background p-4 text-base leading-relaxed">Nenhuma conversa recebida. Os responsáveis poderão iniciar uma conversa quando seu canal estiver ativo.</p> : <>
      <div className="space-y-2"><label htmlFor="support-inbox-thread" className="block text-base font-semibold">Conversa recebida</label><select id="support-inbox-thread" value={thread?.id || ""} onChange={event => setSelectedId(event.target.value)} className="min-h-12 w-full rounded-xl border border-input bg-background p-3 text-base focus-visible:ring-2 focus-visible:ring-ring">{threads.map(item => <option key={item.id} value={item.id}>{item.parent_name || "Responsável"} · iniciada em {supportDate(item.created_at)}</option>)}</select></div>
      {thread && <SupportConversation key={thread.id} contact={contact} threadId={thread.id} parentName={thread.parent_name} staff />}
    </>}
  </section>;
}
