import { toast } from "sonner";
import { usePresentation } from "@/hooks/usePresentation";
import PresentationMessageForm from "@/components/forms/PresentationMessageForm";
import type { SupportKind } from "@/types/support";

interface Props { kind: SupportKind; staff?: boolean }
export default function PresentationConversation({ kind, staff = false }: Props) {
  const { state, setState } = usePresentation();
  const send = (content: string) => {
    const message = { id: crypto.randomUUID(), from: staff ? "staff" as const : "parent" as const, content, time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) };
    setState(previous => ({ ...previous, messages: { ...previous.messages, [kind]: [...previous.messages[kind], message].slice(-50) } }));
    toast.success("Mensagem adicionada à simulação. Nenhuma pessoa real foi contatada.");
  };
  return <section className="space-y-4">
    <h3 className="font-heading text-xl font-semibold">{staff ? "Responder como equipe · simulação" : "Conversa de demonstração"}</h3>
    <p className="text-base leading-relaxed">{staff ? "Sua resposta aparecerá na mesma conversa no painel da família." : "Depois de enviar, abra Área da equipe para escrever uma resposta fictícia e volte aqui para vê-la."} Não inclua informações clínicas.</p>
    <div role="log" aria-live="polite" aria-label="Mensagens simuladas" className="max-h-80 space-y-3 overflow-y-auto rounded-xl border border-border bg-background p-4">
      {!state.messages[kind].length && <p className="text-base">Nenhuma mensagem de teste ainda.</p>}
      {state.messages[kind].map(message => <article key={message.id} className={`space-y-2 rounded-xl p-4 ${message.from === "parent" ? "bg-muted" : "bg-accent"}`}><p className="text-base font-semibold">{message.from === "parent" ? "Responsável fictício" : "Equipe fictícia"} · {message.time}</p><p className="whitespace-pre-wrap break-words text-base leading-relaxed">{message.content}</p></article>)}
    </div>
    <PresentationMessageForm id={`${kind}-${staff ? "staff" : "parent"}`} staff={staff} onSend={send} />
  </section>;
}
