import { useEffect, useRef } from "react";
import { CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import sofiaAvatar from "@/assets/sofia-avatar.png";
import type { SofiaMessage } from "@/types/sofia";

interface SofiaMessagesProps { messages: SofiaMessage[]; isTyping: boolean; error?: string; onRetry: () => void; busy: boolean }

export default function SofiaMessages({ messages, isTyping, error, onRetry, busy }: SofiaMessagesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = containerRef.current;
    container?.scrollTo({ top: container.scrollHeight, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [messages, isTyping, error]);
  return (
    <div ref={containerRef} className="max-h-[360px] min-h-[200px] flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
      <div role="log" aria-label="Conversa com Sofia" aria-live="polite" aria-relevant="additions" className="space-y-4">
        {messages.map(item => <div key={item.id} className={cn("flex items-start gap-2", item.from === "user" && "flex-row-reverse")}>
          {item.from === "sofia" && <img src={sofiaAvatar} alt="" className="mt-1 h-8 w-8 shrink-0 rounded-xl object-cover" />}
          <div className="max-w-[88%] space-y-1">
            <p className={cn("whitespace-pre-line break-words rounded-2xl p-4 text-base leading-relaxed", item.from === "sofia" ? "sofia-bubble" : "bg-muted")}>
              <span className="sr-only">{item.from === "sofia" ? "Sofia: " : "Você: "}</span>
              {item.text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => part.startsWith("**") && part.endsWith("**") ? <strong key={index}>{part.slice(2, -2)}</strong> : <span key={index}>{part}</span>)}
            </p>
            <p className="px-1 text-sm">{item.time}{item.responseMode && ` · ${item.responseMode === "basic" ? "Consulta básica · sem IA generativa" : "Resposta gerada por IA"}`}</p>
          </div>
        </div>)}
      </div>
      {isTyping && <p role="status" className="rounded-2xl bg-accent p-4 text-base">Sofia está preparando sua resposta…</p>}
      {error && <div role="alert" className="space-y-2 rounded-2xl border border-destructive bg-card p-4">
        <p className="flex items-start gap-2 text-base"><CircleAlert size={20} className="mt-1 shrink-0" aria-hidden="true" />{error}</p>
        <button type="button" onClick={onRetry} disabled={busy} className="min-h-11 rounded-xl border border-border px-4 text-base font-semibold hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50">Tentar enviar novamente</button>
      </div>}
    </div>
  );
}
