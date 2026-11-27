import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CircleAlert } from "lucide-react";
import { toast } from "sonner";
import PedagogyStudyGuide from "@/components/features/PedagogyStudyGuide";
import { usePresentation } from "@/hooks/usePresentation";

const schema = z.object({ subject: z.string().trim().min(2, "Informe uma matéria fictícia.").max(60, "Use até 60 caracteres."), duration: z.enum(["20", "30", "45"]) });
type StudyValues = z.infer<typeof schema>;
export default function PedagogyStudyDemo() {
  const { markChecked } = usePresentation();
  const [plan, setPlan] = useState<StudyValues | null>(null);
  const form = useForm<StudyValues>({ resolver: zodResolver(schema), defaultValues: { subject: "Matemática", duration: "30" } });
  return <div className="grid items-start gap-5 xl:grid-cols-5"><div className="space-y-5 xl:col-span-3">
    <p className="rounded-xl bg-accent p-4 text-base leading-relaxed">Rotina de demonstração gerada por regras locais, sem IA generativa ou envio externo. Use apenas informações fictícias. No modo real, a orientação usa o serviço da Sofia.</p>
    <form noValidate className="school-card space-y-4" onSubmit={form.handleSubmit(values => { setPlan(values); markChecked("pedagogy"); toast.success("Rotina fictícia gerada. Nenhum dado foi enviado."); })}>
      <div className="space-y-2"><label htmlFor="pedagogy-demo-subject" className="block text-base font-semibold">Matéria de exemplo</label><input id="pedagogy-demo-subject" className="school-field" maxLength={60} {...form.register("subject")} aria-invalid={!!form.formState.errors.subject} aria-describedby={form.formState.errors.subject ? "pedagogy-demo-error" : undefined} />{form.formState.errors.subject && <p id="pedagogy-demo-error" role="alert" className="flex gap-2 text-base text-destructive"><CircleAlert size={20} aria-hidden="true" />{form.formState.errors.subject.message}</p>}</div>
      <div className="space-y-2"><label htmlFor="pedagogy-demo-duration" className="block text-base font-semibold">Tempo disponível</label><select id="pedagogy-demo-duration" className="school-field" {...form.register("duration")}><option value="20">20 minutos</option><option value="30">30 minutos</option><option value="45">45 minutos</option></select></div>
      <button type="submit" className="school-button">Gerar rotina de exemplo</button>
    </form>
    {plan && <section aria-live="polite" className="school-card space-y-4"><h3 className="font-heading text-xl font-semibold">{plan.subject} · {plan.duration} minutos</h3><ol className="list-inside list-decimal space-y-3 text-base leading-relaxed"><li><strong>5 minutos:</strong> escolha um tópico e lembre o que já sabe.</li><li><strong>{Number(plan.duration) - 10} minutos:</strong> resolva exercícios e explique as respostas sem consultar o material.</li><li><strong>5 minutos:</strong> confira os erros e anote uma dúvida para levar ao professor.</li></ol><p className="text-base leading-relaxed text-muted-foreground">Faça uma pausa ao terminar. Revisite as dúvidas no próximo dia de estudo. Este plano é uma sugestão fictícia, não uma avaliação individual.</p></section>}
  </div><div className="xl:col-span-2"><PedagogyStudyGuide /></div></div>;
}
