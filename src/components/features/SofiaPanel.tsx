import type { JourneySelection } from "@/types/sofia";
import { useSofia } from "@/hooks/useSofia";
import SofiaHeader from "@/components/features/SofiaHeader";
import SofiaOverview from "@/components/features/SofiaOverview";
import SofiaConversation from "@/components/features/SofiaConversation";
import SofiaServiceNotice from "@/components/features/SofiaServiceNotice";

export default function SofiaPanel({ student, context, periodId }: JourneySelection) {
  const sofia = useSofia({ student, context, periodId });
  return <div className="space-y-6 text-foreground">
    <section className="overflow-hidden rounded-3xl border border-border bg-accent shadow-card">
      <SofiaHeader report={sofia.report} />
      <details className="px-4 py-3 sm:px-5"><summary className="flex min-h-11 cursor-pointer items-center text-base font-medium">Sobre os dados deste acompanhamento</summary><p className="pb-3 text-base leading-relaxed">{context.coverageNote}</p></details>
    </section>
    <SofiaServiceNotice message={sofia.serviceNotice} />
    <div className="grid items-start gap-6 lg:grid-cols-2 xl:grid-cols-5">
      <div className="min-w-0 xl:col-span-3">
        <SofiaConversation messages={sofia.messages} isTyping={sofia.isTyping} error={sofia.chatError} busy={sofia.busy} failedQuestion={sofia.failedQuestion} onSend={sofia.sendMessage} studentName={student.name} context={context} />
      </div>
      <div className="min-w-0 xl:col-span-2">
        <SofiaOverview report={sofia.report} student={student} context={context} generatedAt={sofia.generatedAt} responseMode={sofia.summaryMode} isGenerating={sofia.isGenerating} busy={sofia.busy} error={sofia.summaryError} onGenerate={sofia.generateSummary} />
      </div>
    </div>
  </div>;
}
