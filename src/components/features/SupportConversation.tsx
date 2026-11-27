import { MessageCircle } from "lucide-react";
import { useSupportConversation } from "@/hooks/useSupportConversation";
import SupportLoadState from "@/components/features/SupportLoadState";
import SupportMessageList from "@/components/features/SupportMessageList";
import SupportMessageForm from "@/components/forms/SupportMessageForm";
import type { SupportContact } from "@/types/support";

interface Props { contact: SupportContact; threadId?: string; parentName?: string; staff?: boolean }
export default function SupportConversation({ contact, threadId, parentName, staff = false }: Props) {
  const conversation = useSupportConversation(contact.id, threadId);
  return <section className="space-y-4">
    <h3 className="flex items-center gap-2 text-lg font-semibold"><MessageCircle size={22} aria-hidden="true" />{staff ? `Conversa com ${parentName || "responsável"}` : "Mensagens com o canal selecionado"}</h3>
    <p className="text-base leading-relaxed">{contact.role === "psychologist" ? "Conversa administrativa exclusiva com o profissional selecionado. Não envie relatos clínicos; combine um canal apropriado para a consulta." : "Use esta conversa para combinar reuniões e esclarecer questões escolares com a equipe. Somente as duas contas participantes têm acesso no portal."}</p>
    <SupportLoadState loading={conversation.loading} error={conversation.error} onRetry={conversation.retry} />
    {!conversation.loading && !conversation.error && <SupportMessageList messages={conversation.messages} userId={conversation.userId} otherName={staff ? parentName || "Responsável" : contact.display_name} />}
    <SupportMessageForm onSend={conversation.send} busy={conversation.busy} disabled={conversation.loading || !!conversation.error || !contact.active || !contact.verified} staff={staff} />
    <p className="text-base">Atualização automática a cada 15 segundos. São exibidas as 200 mensagens mais recentes.</p>
  </section>;
}
