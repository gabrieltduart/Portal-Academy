import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { supportMessageFormSchema, type MessageValues } from "@/lib/supportSchemas";
import SupportTextarea from "@/components/forms/SupportTextarea";
import SupportAcknowledgment from "@/components/forms/SupportAcknowledgment";

interface Props { onSend: (content: string) => Promise<unknown>; busy: boolean; disabled?: boolean; staff?: boolean }
export default function SupportMessageForm({ onSend, busy, disabled, staff = false }: Props) {
  const form = useForm<MessageValues>({ resolver: zodResolver(supportMessageFormSchema), defaultValues: { content: "", acknowledged: staff } });
  const submit = (values: MessageValues) => onSend(values.content).then(() => form.reset({ content: "", acknowledged: staff })).catch(() => undefined);
  return <form onSubmit={form.handleSubmit(submit)} noValidate className="space-y-4">
    <fieldset disabled={busy || disabled} className="space-y-4 disabled:opacity-60">
      <SupportTextarea {...form.register("content")} id="support-message" label={staff ? "Sua resposta ao responsável" : "Sua mensagem"} placeholder="Escreva um assunto administrativo, sem incluir dados clínicos ou documentos." maxLength={2000} rows={4} error={form.formState.errors.content?.message} />
      <p className="text-base">{form.watch("content").length} / 2000 caracteres · respostas humanas, sem IA</p>
      {!staff && <SupportAcknowledgment id="support-message-ack" registration={form.register("acknowledged")} error={form.formState.errors.acknowledged?.message} />}
      <button type="submit" disabled={busy || disabled} className={staff ? "sofia-secondary w-full" : "sofia-primary w-full"}><Send size={20} aria-hidden="true" />{busy ? "Enviando…" : staff ? "Enviar resposta" : "Enviar mensagem"}</button>
    </fieldset>
  </form>;
}
