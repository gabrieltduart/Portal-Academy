import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { supportDate } from "@/lib/supportFormatting";
import type { SupportMessage } from "@/types/support";

interface Props { messages: SupportMessage[]; userId?: string; otherName: string }
export default function SupportMessageList({ messages, userId, otherName }: Props) {
  const container = useRef<HTMLOListElement>(null);
  const latestId = messages[messages.length - 1]?.id;
  useEffect(() => { if (container.current) container.current.scrollTop = container.current.scrollHeight; }, [latestId]);
  if (!messages.length) return <p className="rounded-2xl bg-background p-5 text-base leading-relaxed">A conversa começa com sua primeira mensagem. A pessoa responsável responderá quando estiver disponível; não há atendimento instantâneo garantido.</p>;
  return <ol ref={container} aria-label="Histórico de mensagens privadas" aria-live="polite" aria-relevant="additions" className="max-h-96 space-y-4 overflow-y-auto rounded-2xl bg-background p-4">
    {messages.map(message => <li key={message.id} className={cn("max-w-[92%] space-y-2 rounded-2xl border border-border p-4", message.user_id === userId ? "ml-auto bg-accent" : "mr-auto bg-card")}>
      <p className="text-base font-semibold">{message.user_id === userId ? "Você" : otherName}</p>
      <p className="whitespace-pre-wrap break-words text-base leading-relaxed">{message.content}</p>
      <time dateTime={message.created_at} className="block text-base">{supportDate(message.created_at)}</time>
    </li>)}
  </ol>;
}
