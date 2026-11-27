import { useCallback, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { askSofia } from "@/lib/sofiaApi";
import type { SofiaChatScope, SofiaMessage, SofiaResponseMode } from "@/types/sofia";

const makeMessage = (from: SofiaMessage["from"], text: string, responseMode?: SofiaResponseMode): SofiaMessage => ({ id: crypto.randomUUID(), from, text, responseMode, time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) });
export function useSofiaChat(scope: SofiaChatScope, greeting: string) {
  const { user, recovering } = useAuth();
  const [messages, setMessages] = useState<SofiaMessage[]>(() => [makeMessage("sofia", greeting)]);
  const [failedQuestion, setFailedQuestion] = useState<string | null>(null);
  const messagesRef = useRef(messages);
  const busyRef = useRef(false);
  const append = (item: SofiaMessage) => { messagesRef.current = [...messagesRef.current, item]; setMessages(messagesRef.current); };
  const chat = useMutation({
    mutationFn: (question: string) => {
      const history = messagesRef.current.slice(1, -1).slice(-12).filter(item => item.responseMode !== "basic").map(item => ({ role: item.from === "user" ? "user" as const : "assistant" as const, content: item.text.slice(0, 4000) }));
      return askSofia({ ...scope, mode: "chat", question, history });
    },
    onSuccess: data => { if (data.reply) append(makeMessage("sofia", data.reply, data.responseMode)); setFailedQuestion(null); },
    onError: (error: Error, question) => { setFailedQuestion(question); toast.error(error.message); },
    onSettled: () => { busyRef.current = false; },
  });
  const sendMessage = useCallback((text: string, retry = false) => {
    const question = text.trim();
    if (!user || recovering) { toast.error("Entre com e-mail e senha para falar com Sofia."); return false; }
    if (!question || question.length > 2000 || busyRef.current) return false;
    busyRef.current = true; setFailedQuestion(null); chat.reset();
    if (!retry) append(makeMessage("user", question));
    chat.mutate(question); return true;
  }, [user, recovering, chat.mutate, chat.reset]);
  return { messages, failedQuestion, sendMessage, busy: chat.isPending, isTyping: chat.isPending,
    chatError: chat.error?.message, serviceNotice: chat.data?.serviceNotice, hasResponse: !!chat.data };
}
