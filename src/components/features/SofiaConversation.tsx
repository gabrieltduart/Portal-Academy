import { forwardRef } from "react";
import { MessageCircle } from "lucide-react";
import SofiaMessages from "@/components/features/SofiaMessages";
import SofiaComposer from "@/components/forms/SofiaComposer";
import sofiaAvatar from "@/assets/sofia-avatar.png";
import type { SofiaContext, SofiaMessage } from "@/types/sofia";

interface Props { messages: SofiaMessage[]; isTyping: boolean; error?: string; busy: boolean; failedQuestion: string | null; onSend: (text: string, retry?: boolean) => boolean; studentName?: string; context?: SofiaContext; demonstration?: boolean }
const SofiaConversation = forwardRef<HTMLElement, Props>(function SofiaConversation({ messages, isTyping, error, busy, failedQuestion, onSend, studentName, context, demonstration = false }, ref) {
  return <section ref={ref} id="sofia-conversation" aria-label="Conversa com Sofia" className="min-w-0 scroll-mt-6 overflow-hidden rounded-3xl border border-ring bg-card shadow-sofia">
    <header className="flex items-center gap-3 border-b border-border bg-accent p-4 sm:p-5">
      <img src={sofiaAvatar} alt="" className="h-12 w-12 rounded-2xl object-cover" />
      <div className="flex-1"><h2 className="font-heading text-xl font-semibold">Converse com Sofia</h2><p className="mt-1 text-sm">{demonstration ? "Demonstração · respostas programadas, sem IA generativa" : "Assistente de IA · português do Brasil"}</p></div>
      <MessageCircle size={24} aria-hidden="true" />
    </header>
    <SofiaMessages messages={messages} isTyping={isTyping} error={error} busy={busy} onRetry={() => { if (failedQuestion) onSend(failedQuestion, true); }} />
    <SofiaComposer onSend={onSend} disabled={busy} studentName={studentName} source={context?.source ?? "general"} periodKind={context?.periodRange.kind ?? "month"} />
  </section>;
});
export default SofiaConversation;
