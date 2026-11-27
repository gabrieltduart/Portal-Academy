import { Sparkles } from "lucide-react";
import type { SofiaReport } from "@/types";
import type { SofiaContext, SofiaStudent, SofiaResponseMode } from "@/types/sofia";
import SofiaSummaryAction from "@/components/features/SofiaSummaryAction";
import SofiaReportDetails from "@/components/features/SofiaReportDetails";
import DownloadReportButton from "@/components/features/DownloadReportButton";

interface Props { report: SofiaReport; student: SofiaStudent; context: SofiaContext; generatedAt: string | null; responseMode: SofiaResponseMode; isGenerating: boolean; busy: boolean; error?: string; onGenerate: () => void }
export default function SofiaOverview({ report, student, context, generatedAt, responseMode, isGenerating, busy, error, onGenerate }: Props) {
  return <section aria-label="Boletim inteligente da Sofia" className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
    <div className="space-y-4 p-4 sm:p-6">
      <p className="flex items-center gap-2 text-base font-medium"><Sparkles size={20} aria-hidden="true" />Boletim inteligente · {context.period}</p>
      <h2 className="font-heading text-2xl font-bold">A jornada em um olhar</h2>
      <p className="text-base leading-relaxed">{context.recordOrigin === "guardian" ? "Análise do cadastro pessoal do responsável; não é um boletim oficial nem foi confirmada pela escola." : context.source === "real" ? "Análise dos registros vinculados à sua conta." : "Análise de exemplo; não é o boletim oficial da escola."}</p>
      {generatedAt ? <p className="whitespace-pre-line rounded-2xl border border-border bg-accent p-4 text-base leading-relaxed">{report.summary}</p> : <p role="status" className="rounded-2xl bg-muted p-4 text-base leading-relaxed">{isGenerating ? "Sofia está preparando automaticamente o resumo do período. As notas e a agenda já podem ser consultadas." : "O resumo ainda não foi gerado. Tente novamente abaixo; não preenchemos informações com suposições."}</p>}
      {generatedAt && <p className="text-base">{responseMode === "basic" ? "Resumo básico automático, sem IA generativa" : "Gerado por IA"} em {generatedAt}. Confirme informações importantes com a escola.</p>}
    </div>
    <SofiaSummaryAction onGenerate={onGenerate} isGenerating={isGenerating} disabled={isGenerating || busy} generatedAt={generatedAt} error={error} />
    {generatedAt && <SofiaReportDetails report={report} student={student} context={context} generatedAt={generatedAt} />}
    <div className="p-4 sm:p-6"><DownloadReportButton report={report} student={student} context={context} responseMode={responseMode} disabled={!generatedAt || isGenerating} />
      {!generatedAt && <p className="mt-2 text-base">O download será liberado após a análise da Sofia.</p>}
    </div>
  </section>;
}
