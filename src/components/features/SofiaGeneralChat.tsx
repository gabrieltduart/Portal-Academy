import type { ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";
import { useSofiaChat } from "@/hooks/useSofiaChat";
import SofiaConversation from "@/components/features/SofiaConversation";
import SofiaServiceNotice from "@/components/features/SofiaServiceNotice";
import SofiaWelcomeCard from "@/components/features/SofiaWelcomeCard";

interface Props { children?: ReactNode; demonstration?: boolean }
export default function SofiaGeneralChat({ children, demonstration = false }: Props) {
  const { user, recovering } = useAuth();
  const { name } = usePlatformBrand();
  const sofia = useSofiaChat({ source: "general" }, demonstration ? `Olá! Sou a **Sofia**, assistente virtual do ${name}.\n\nAs matérias e notas exibidas no painel são **exemplos fictícios**, não dados reais de um aluno. Nesta conversa ofereço orientações gerais sobre **organização dos estudos e apoio em casa**, sem analisar os exemplos como registros escolares. Como posso ajudar?` : `Olá! Sou a **Sofia**, assistente virtual do ${name}. Você já pode conversar comigo.\n\nPosso ajudar com **organização dos estudos, apoio em casa e acesso ao boletim**. Ainda não há registros de um aluno carregados nesta conversa, então não posso informar notas, faltas ou provas. Como posso ajudar?`);
  if (!user || recovering) return null;
  return <div className="space-y-6 text-foreground">
    <SofiaServiceNotice message={sofia.serviceNotice} />
    <div className="grid items-start gap-6 xl:grid-cols-5">
      <div className="min-w-0 xl:col-span-3"><SofiaConversation messages={sofia.messages} isTyping={sofia.isTyping} error={sofia.chatError} busy={sofia.busy} failedQuestion={sofia.failedQuestion} onSend={sofia.sendMessage} /></div>
      <aside className="space-y-6 xl:col-span-2"><SofiaWelcomeCard />{children}</aside>
    </div>
  </div>;
}
