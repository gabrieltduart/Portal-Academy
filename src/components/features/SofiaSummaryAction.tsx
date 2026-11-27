import { Sparkles, CircleAlert } from "lucide-react";

interface SofiaSummaryActionProps { onGenerate: () => void; isGenerating: boolean; disabled: boolean; generatedAt: string | null; error?: string }

export default function SofiaSummaryAction({ onGenerate, isGenerating, disabled, generatedAt, error }: SofiaSummaryActionProps) {
  return (
    <div className="space-y-3 px-4 pb-4 sm:px-5">
      <p className="text-base leading-relaxed">O resumo é preparado automaticamente ao selecionar o aluno e o período.</p>
      <button type="button" onClick={onGenerate} disabled={disabled} aria-busy={isGenerating} className="sofia-secondary w-full">
        <Sparkles size={20} aria-hidden="true" />{isGenerating ? "Sofia está preparando o resumo…" : error ? "Tentar gerar resumo novamente" : generatedAt ? "Atualizar resumo com Sofia" : "Gerar resumo com Sofia"}
      </button>
      {isGenerating && <p role="status" className="text-sm">Analisando as matérias e atividades disponíveis. Isso pode levar alguns segundos.</p>}
      {error && <p role="alert" className="flex items-start gap-2 text-base"><CircleAlert size={20} className="mt-1 shrink-0" aria-hidden="true" />{error}</p>}
    </div>
  );
}
