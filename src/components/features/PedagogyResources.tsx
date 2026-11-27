import { ArrowUpRight, Brain, HeartHandshake, MessagesSquare } from "lucide-react";
import type { PedagogyDialogState } from "@/types/pedagogy";

interface Props { onOpen: (action: PedagogyDialogState) => void; demo: boolean }
export default function PedagogyResources({ onOpen, demo }: Props) {
  return <section aria-labelledby="pedagogy-resources" className="space-y-4">
    <h2 id="pedagogy-resources" className="font-heading text-xl font-semibold">Que apoio você procura?</h2>
    <div className="grid gap-5 lg:grid-cols-5">
      <article className="school-card flex flex-col gap-5 p-6 sm:p-8 lg:col-span-2 lg:row-span-2">
        <div className="flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary"><HeartHandshake size={26} aria-hidden="true" /></span><span className="school-eyebrow">01 / ESCUTA</span></div>
        <h3 className="font-heading text-2xl font-semibold">Suporte socioemocional</h3>
        <p className="text-base leading-relaxed text-muted-foreground">Busque um profissional para conversar sobre convivência, dificuldades na rotina escolar e necessidades de apoio. A escuta psicológica é realizada por uma pessoa, nunca pela IA.</p>
        <p className="rounded-xl bg-accent p-4 text-base leading-relaxed">Use o canal para combinar um atendimento. Relatos clínicos e diagnósticos devem ser tratados diretamente com o profissional.</p>
        <button type="button" className="school-button-secondary mt-auto justify-between" onClick={() => onOpen({ mode: "booking", kind: "psychology" })}>{demo ? "Explorar atendimento fictício" : "Consultar profissionais e agenda"}<ArrowUpRight size={20} aria-hidden="true" /></button>
      </article>
      <article className="school-card space-y-4 p-6 lg:col-span-3">
        <div className="flex items-center gap-3"><Brain size={26} className="text-primary" aria-hidden="true" /><p className="school-eyebrow">02 / APRENDIZAGEM</p></div>
        <h3 className="font-heading text-xl font-semibold">Orientação de estudos</h3>
        <p className="text-base leading-relaxed text-muted-foreground">Planeje revisões, pratique memorização ativa e organize o tempo de preparação para provas com a Sofia. Somente informações de estudo que você escolher compartilhar.</p>
        <button type="button" className="school-button-secondary" onClick={() => onOpen({ mode: "study", kind: "school" })}>{demo ? "Testar rotina de exemplo" : "Organizar estudos com Sofia"}<ArrowUpRight size={18} aria-hidden="true" /></button>
      </article>
      <article className="school-card space-y-4 p-6 lg:col-span-3">
        <div className="flex items-center gap-3"><MessagesSquare size={26} className="text-primary" aria-hidden="true" /><p className="school-eyebrow">03 / DIÁLOGO</p></div>
        <h3 className="font-heading text-xl font-semibold">Atendimento com a equipe pedagógica</h3>
        <p className="text-base leading-relaxed text-muted-foreground">Agende uma conversa sobre aprendizagem com a coordenação ou professores da escola. A agenda pedagógica e o canal da psicologia são separados; as mensagens não são enviadas à Sofia.</p>
        <div className="flex flex-wrap gap-3"><button type="button" className="school-button-secondary" onClick={() => onOpen({ mode: "booking", kind: "school" })}>Consultar agenda pedagógica<ArrowUpRight size={18} aria-hidden="true" /></button><button type="button" className="school-button-secondary" onClick={() => onOpen({ mode: "message", kind: "school" })}>Enviar mensagem<ArrowUpRight size={18} aria-hidden="true" /></button></div>
      </article>
    </div>
  </section>;
}
