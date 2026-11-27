import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CircleAlert } from "lucide-react";
interface Props { busy: boolean; onSend: (question: string) => Promise<void> }
const schema = z.object({ question: z.string().trim().min(2, "Digite uma pergunta.").max(1200, "Use até 1.200 caracteres.") });
export default function SchoolChatComposer({ busy, onSend }: Props) {
  const form = useForm<{ question: string }>({ resolver: zodResolver(schema), defaultValues: { question: "" } });
  return <form className="space-y-2 border-t border-border bg-card p-4" noValidate onSubmit={form.handleSubmit(async values => { await onSend(values.question); form.reset(); })}><label htmlFor="school-chat-question" className="block text-xs font-semibold">Sua pergunta para a Sofia</label><div className="flex items-end gap-2"><textarea id="school-chat-question" className="school-field min-h-12 resize-none" rows={2} maxLength={1200} placeholder="Qual a próxima prova?" disabled={busy} {...form.register("question")} aria-invalid={!!form.formState.errors.question} /><button className="school-button h-12 w-12 shrink-0 p-0" type="submit" disabled={busy} aria-label="Enviar pergunta"><Send size={18} /></button></div>{form.formState.errors.question && <p role="alert" className="flex gap-1 text-xs text-destructive"><CircleAlert size={14} />{form.formState.errors.question.message}</p>}<p className="text-[11px] leading-relaxed text-muted-foreground">Simulação local · não digite dados de saúde ou documentos.</p></form>;
}
