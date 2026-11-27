import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CircleAlert } from "lucide-react";
import SofiaQuickReplies from "@/components/features/SofiaQuickReplies";

const questionSchema = z.object({ question: z.string().trim().min(1, "Escreva sua pergunta.").max(2000, "Use até 2.000 caracteres.") });
type QuestionForm = z.infer<typeof questionSchema>;
interface SofiaComposerProps { onSend: (text: string) => boolean; disabled: boolean; studentName?: string; source: "demonstration" | "real" | "general"; periodKind: "month" | "quarter" }

export default function SofiaComposer({ onSend, disabled, studentName, source, periodKind }: SofiaComposerProps) {
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<QuestionForm>({ resolver: zodResolver(questionSchema), defaultValues: { question: "" } });
  const submit = handleSubmit(({ question }) => { if (onSend(question)) reset(); });
  return (
    <div className="space-y-3 border-t border-border bg-card p-4 sm:p-5">
      <form onSubmit={submit} className="space-y-3">
        <label htmlFor="sofia-question" className="block text-base font-semibold">Escreva aqui para conversar</label>
        <div className="flex items-end gap-2 rounded-2xl border border-border bg-muted p-2 focus-within:ring-2 focus-within:ring-ring">
          <textarea id="sofia-question" {...register("question")} rows={2} maxLength={2000} disabled={disabled} placeholder={studentName ? `Como ${studentName.split(" ")[0]} está nos estudos?` : "Sofia, como posso apoiar os estudos em casa?"}  aria-invalid={!!errors.question} aria-describedby={errors.question ? "sofia-question-error sofia-privacy" : "sofia-privacy"} className="min-w-0 flex-1 resize-none bg-transparent px-2 py-1 text-base leading-relaxed outline-none disabled:cursor-not-allowed disabled:opacity-50" onKeyDown={event => { if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); void submit(); } }} />
          <button type="submit" disabled={disabled || !watch("question").trim()} aria-label="Enviar pergunta para Sofia" className="sofia-primary h-12 shrink-0 !px-3"><Send size={20} aria-hidden="true" /><span className="hidden sm:inline">Enviar</span></button>
        </div>
        {errors.question && <p id="sofia-question-error" role="alert" className="flex items-center gap-2 text-sm"><CircleAlert size={16} aria-hidden="true" />{errors.question.message}</p>}
        <p id="sofia-privacy" className="text-sm leading-relaxed">{source === "general" ? "Orientação educativa geral, sem boletim carregado." : source === "demonstration" ? "Modo demonstrativo com dados de exemplo." : "Consulta limitada ao aluno e período selecionados."} Não envie documentos ou informações pessoais na conversa.</p>
      </form>
      {disabled && <p role="status" className="text-sm leading-relaxed">Sua mensagem foi enviada. Aguarde a resposta da Sofia.</p>}
      <SofiaQuickReplies onSend={onSend} disabled={disabled} periodKind={periodKind} general={source === "general"} />
    </div>
  );
}
