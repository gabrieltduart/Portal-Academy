import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { downloadStudentReport, type ReportPdfData } from "@/lib/downloadStudentReport";

export default function DownloadReportButton({ report, student, context, responseMode, disabled = false, onDownloaded }: ReportPdfData & { disabled?: boolean; onDownloaded?: () => void }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const handleDownload = () => {
    if (isGenerating || disabled) return;
    setIsGenerating(true);
    downloadStudentReport({ report, student, context, responseMode })
      .then(() => { toast.success("Relatório em PDF gerado. Verifique seus downloads."); onDownloaded?.(); })
      .catch((error: unknown) => {
        console.error("Falha ao gerar o relatório em PDF:", error);
        toast.error("Não foi possível gerar o PDF. Tente baixar novamente.");
      })
      .finally(() => setIsGenerating(false));
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={isGenerating || disabled}
      aria-busy={isGenerating}
      className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-base font-semibold text-foreground transition-transform duration-200 hover:-translate-y-0.5 hover:bg-muted active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isGenerating ? <Loader2 size={18} aria-hidden="true" /> : <Download size={18} aria-hidden="true" />}
      <span aria-live="polite">{isGenerating ? "Gerando PDF..." : "Baixar Relatório"}</span>
    </button>
  );
}
