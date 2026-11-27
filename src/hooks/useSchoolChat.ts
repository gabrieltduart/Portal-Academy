import { useCallback, useEffect, useRef, useState } from "react";
import { simulateSchoolAssistant, SCHOOL_ASSISTANT_WELCOME } from "@/lib/schoolaiAssistant";
import type { SchoolAssistantContext } from "@/lib/schoolaiAssistant";
import type { SchoolChatMessage } from "@/types/schoolai";
const welcome = (): SchoolChatMessage => ({ id: "welcome", role: "assistant", content: SCHOOL_ASSISTANT_WELCOME });
export function useSchoolChat(context: SchoolAssistantContext) {
  const [messages, setMessages] = useState<SchoolChatMessage[]>([welcome()]);
  const [busy, setBusy] = useState(false);
  const mounted = useRef(true);
  const locked = useRef(false);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  const send = useCallback(async (question: string) => {
    if (locked.current || !question.trim()) return;
    locked.current = true; setBusy(true);
    setMessages(previous => [...previous.slice(-38), { id: crypto.randomUUID(), role: "user", content: question.trim() }]);
    const response = await simulateSchoolAssistant(question, context);
    if (mounted.current) { setMessages(previous => [...previous, { id: crypto.randomUUID(), role: "assistant", content: response }]); setBusy(false); }
    locked.current = false;
  }, [context]);
  const clear = useCallback(() => { if (!locked.current) setMessages([welcome()]); }, []);
  return { messages, busy, send, clear };
}
