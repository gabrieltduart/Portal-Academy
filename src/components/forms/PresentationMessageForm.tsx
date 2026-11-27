import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { presentationMessageSchema, type PresentationMessageValues } from "@/lib/presentationSchemas";
import SupportTextarea from "@/components/forms/SupportTextarea";

interface Props { onSend: (content: string) => void; staff?: boolean; id: string }
export default function PresentationMessageForm({ onSend, staff = false, id }: Props) {
  const form = useForm<PresentationMessageValues>({ resolver: zodResolver(presentationMessageSchema), defaultValues: { content: "" } });
  return <form onSubmit={form.handleSubmit(values => { onSend(values.content); form.reset(); })} noValidate className="space-y-4">
    <SupportTextarea {...form.register("content")} id={`presentation-message-${id}`} label={staff ? "Resposta fictícia da equipe" : "Mensagem de teste do responsável"} maxLength={2000} error={form.formState.errors.content?.message} placeholder="Use apenas um texto fictício para a apresentação." />
    <button type="submit" className={staff ? "sofia-secondary w-full" : "sofia-primary w-full"}>{staff ? "Simular resposta da equipe" : "Simular envio de mensagem"}</button>
  </form>;
}
