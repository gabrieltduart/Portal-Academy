import { useEffect, useRef } from "react";
import type { SchoolChatMessage } from "@/types/schoolai";
interface Props { messages: SchoolChatMessage[]; busy: boolean }
export default function SchoolChatMessages({ messages, busy }: Props) {
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest", behavior: "auto" }); }, [messages, busy]);
  return <div role="log" aria-live="polite" aria-label="Conversa com a Sofia" className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-background p-4">{messages.map(message => <div key={message.id} className={`max-w-[95%] rounded-2xl p-3 ${message.role === "user" ? "ml-auto bg-secondary" : "mr-auto border border-border bg-card"}`}><p className="mb-1 text-xs font-semibold text-primary">{message.role === "assistant" ? "Sofia · resposta simulada" : "Você"}</p><p className="whitespace-pre-wrap break-words text-base leading-relaxed">{message.content}</p></div>)}{busy && <p role="status" className="text-sm text-muted-foreground">Preparando resposta…</p>}<div ref={end} /></div>;
}
