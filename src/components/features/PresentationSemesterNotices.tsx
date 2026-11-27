import { Mail, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { usePresentation } from "@/hooks/usePresentation";
import { getAcademicExampleContext } from "@/constants/academicExamples";
import { presentationReport } from "@/lib/presentationReport";
import { formatScore } from "@/lib/journeyMetrics";
import PresentationNoticePreferences from "@/components/forms/PresentationNoticePreferences";
import type { PresentationNotice } from "@/types/presentation";

export default function PresentationSemesterNotices() {
  const { state, setState, markChecked } = usePresentation();
  const context = getAcademicExampleContext({ id: "presentation-semester", label: "2º semestre de 2026 · amostra fictícia de novembro", kind: "quarter", start: "2026-07-01", end: "2026-12-31" });
  const report = presentationReport(context);
  const content = `SIMULAÇÃO · Resultados do 2º semestre de 2026\n\nOlá, responsável fictício!\n\n${report.summary}\n\nNotas por matéria:\n${context.subjects.map(subject => `${subject.name}: ${formatScore(subject.grade)} / 10`).join("\n")}\n\nFrequência na amostra: ${formatScore(context.student.attendance, "%")}.\n\nPontos de atenção:\n${report.attentionPoints.join("\n")}\n\nRecomendações:\n${report.recommendations.join("\n")}\n\nAmostra parcial de novembro, não um semestre completo. Nenhum dado de saúde está incluído. Nenhum envio externo é realizado.`;
  const simulate = () => {
    if (!state.preferences.consent || (!state.preferences.email && !state.preferences.whatsapp)) { toast.error("Aplique as preferências e confirme a simulação primeiro."); return; }
    const time = new Date().toLocaleString("pt-BR");
    const notices: PresentationNotice[] = (["email", "whatsapp"] as const).filter(channel => state.preferences[channel]).map(channel => ({ id: crypto.randomUUID(), channel, content, time }));
    setState(previous => ({ ...previous, notices: [...notices, ...previous.notices].slice(0, 10) })); markChecked("semester-notices");
    toast.success("Fechamento semestral simulado. Confira as prévias; nada foi enviado.");
  };
  return <div className="space-y-6">
    <section className="space-y-3 rounded-3xl border border-border bg-accent p-6 sm:p-8"><p className="text-base font-semibold">Fim do semestre · notificação de exemplo</p><h2 className="font-heading text-2xl font-bold">Resultados do filho por e-mail e WhatsApp</h2><p className="max-w-3xl text-base leading-relaxed">Teste os canais, o fechamento e a mensagem que a família veria. A demonstração usa a amostra acadêmica de novembro; não agenda disparos nem representa uma entrega real.</p></section>
    <div className="grid items-start gap-6 lg:grid-cols-5"><aside className="space-y-5 lg:col-span-2"><PresentationNoticePreferences /><button type="button" disabled={!state.preferences.consent || (!state.preferences.email && !state.preferences.whatsapp)} onClick={simulate} className="sofia-primary w-full">Simular fechamento do semestre</button><p className="text-base leading-relaxed">No uso real, o envio automático depende de remetente verificado, modelo WhatsApp aprovado, credenciais, consentimento e agendamento no servidor.</p></aside>
      <section className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6 lg:col-span-3"><h3 className="font-heading text-xl font-semibold">Prévias e histórico de teste</h3>{!state.notices.length && <p className="text-base leading-relaxed">Aplique as preferências e clique em “Simular fechamento do semestre” para ver o e-mail e o WhatsApp.</p>}{state.notices.map(notice => <details key={notice.id} className="rounded-xl border border-border bg-background p-4" open={state.notices.indexOf(notice) < 2}><summary className="flex min-h-11 cursor-pointer flex-wrap items-center gap-2 rounded-lg text-base font-semibold focus-visible:ring-2 focus-visible:ring-ring">{notice.channel === "email" ? <Mail size={20} aria-hidden="true" /> : <MessageCircle size={20} aria-hidden="true" />}{notice.channel === "email" ? "E-mail" : "WhatsApp"} · prévia gerada, não enviada · {notice.time}</summary><p className="mt-4 whitespace-pre-wrap break-words text-base leading-relaxed">{notice.content}</p></details>)}</section>
    </div>
  </div>;
}
