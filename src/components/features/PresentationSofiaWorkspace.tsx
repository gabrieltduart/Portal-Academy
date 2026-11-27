import { useMemo, useState, useCallback } from "react";
import { usePresentation } from "@/hooks/usePresentation";
import { presentationReply, presentationReport } from "@/lib/presentationReport";
import { ACADEMIC_EXAMPLE_STUDENT } from "@/constants/academicExamples";
import SofiaConversation from "@/components/features/SofiaConversation";
import DownloadReportButton from "@/components/features/DownloadReportButton";
import type { SofiaContext, SofiaMessage } from "@/types/sofia";

interface Props { context: SofiaContext }
const INITIAL_MESSAGES: SofiaMessage[] = [{ id: "presentation-welcome", from: "sofia", text: "Olá! Sou a Sofia na **apresentação desta plataforma escolar**. Posso mostrar o resumo fictício de Alex, as notas, as tarefas e a frequência.\n\nEste chat usa **respostas programadas, sem IA generativa**. Nenhuma ficha de saúde ou conversa privada é consultada. Pergunte, por exemplo: Como Alex está em Matemática?", time: "Demonstração", responseMode: "basic" }];
export default function PresentationSofiaWorkspace({ context }: Props) {
  const { state, setState, markChecked } = usePresentation();
  const [generatedAt, setGeneratedAt] = useState<string | null>(null);
  const report = useMemo(() => presentationReport(context), [context]);
  const messages = state.chat[context.period] || INITIAL_MESSAGES;
  const send = useCallback((text: string) => {
    if (!text.trim() || context.source !== "demonstration") return false;
    const time = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    const userMessage: SofiaMessage = { id: crypto.randomUUID(), from: "user", text: text.trim(), time };
    const reply: SofiaMessage = { id: crypto.randomUUID(), from: "sofia", text: presentationReply(text, context), time, responseMode: "basic" };
    setState(previous => ({ ...previous, chat: { ...previous.chat, [context.period]: [...(previous.chat[context.period] || INITIAL_MESSAGES), userMessage, reply].slice(-50) } }));
    markChecked("sofia"); return true;
  }, [context, setState, markChecked]);
  const student = { ...ACADEMIC_EXAMPLE_STUDENT, parentId: "presentation-only", overallAverage: context.student.overallAverage, attendance: context.student.attendance };
  return <div className="space-y-6">
    <section className="space-y-3 rounded-3xl border border-border bg-accent p-6"><p className="text-base font-semibold">Sofia · conversa e relatório de demonstração</p><h2 className="font-heading text-2xl font-bold">Uma visão clara dos estudos de Alex</h2><p className="text-base leading-relaxed">Respostas locais baseadas somente nos exemplos acadêmicos. No modo real, a Sofia continua usando o serviço de IA e os registros autorizados.</p></section>
    <div className="flex flex-wrap gap-3">{["Resumo do desempenho", "Como está em Matemática?", "Quais são as tarefas?", "Como está a frequência?"].map(question => <button type="button" key={question} className="sofia-secondary" onClick={() => send(question)}>{question}</button>)}</div>
    <div className="grid items-start gap-6 xl:grid-cols-5"><div className="min-w-0 xl:col-span-3"><SofiaConversation messages={messages} isTyping={false} busy={false} failedQuestion={null} onSend={send} studentName="Alex (fictício)" context={context} demonstration /></div>
      <aside className="space-y-5 rounded-3xl border border-border bg-card p-4 sm:p-6 xl:col-span-2"><h3 className="font-heading text-xl font-semibold">Resumo fictício do período</h3><p className="text-base leading-relaxed">{report.summary}</p><div className="space-y-3"><h4 className="text-lg font-semibold">Pontos de atenção</h4>{report.attentionPoints.map(item => <p key={item} className="text-base leading-relaxed">{item}</p>)}</div><div className="space-y-3"><h4 className="text-lg font-semibold">Recomendações</h4>{report.recommendations.map(item => <p key={item} className="text-base leading-relaxed">{item}</p>)}</div>
        <button type="button" className="sofia-secondary w-full" onClick={() => { setGeneratedAt(new Date().toLocaleString("pt-BR")); markChecked("sofia"); }}>Atualizar resumo de exemplo</button><p role="status" className="text-base">{generatedAt ? `Resumo de teste atualizado em ${generatedAt}` : "Resumo automático local, sem IA generativa."}</p>
        <DownloadReportButton report={report} student={student} context={context} responseMode="basic" onDownloaded={() => markChecked("pdf")} />
      </aside></div>
  </div>;
}
