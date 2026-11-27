import { useSofiaChat } from "@/hooks/useSofiaChat";
import SofiaConversation from "@/components/features/SofiaConversation";
import SofiaServiceNotice from "@/components/features/SofiaServiceNotice";
import PedagogyStudyGuide from "@/components/features/PedagogyStudyGuide";

const QUESTIONS = ["Como organizar 30 minutos de estudo por dia?", "Como revisar para uma prova usando memorização ativa?", "Como ajudar meu filho a planejar as tarefas da semana?"];
export default function PedagogyStudyChat() {
  const chat = useSofiaChat({ source: "general" }, "Olá! Sou a **Sofia**. Posso ajudar a organizar a rotina de estudos, propor revisões e explicar técnicas de memorização. Diga qual matéria deseja estudar e quanto tempo tem disponível.\n\nEsta conversa é de orientação educacional: não consulto fichas de saúde, mensagens com profissionais, agendamentos ou registros de um aluno. Não envie informações clínicas.");
  return <div className="space-y-5">
    <p className="text-base leading-relaxed text-muted-foreground">Orientação por IA em português. Revise as sugestões com a família e os professores; não são um diagnóstico nem uma avaliação psicológica.</p>
    <SofiaServiceNotice message={chat.serviceNotice} />
    <div className="flex flex-wrap gap-3" aria-label="Sugestões de perguntas sobre estudos">{QUESTIONS.map(question => <button key={question} type="button" className="school-button-secondary text-left" disabled={chat.busy} onClick={() => chat.sendMessage(question)}>{question}</button>)}</div>
    <div className="grid items-start gap-5 xl:grid-cols-5"><div className="min-w-0 xl:col-span-3"><SofiaConversation messages={chat.messages} isTyping={chat.isTyping} busy={chat.busy} error={chat.chatError} failedQuestion={chat.failedQuestion} onSend={chat.sendMessage} /></div><div className="xl:col-span-2"><PedagogyStudyGuide /></div></div>
  </div>;
}
