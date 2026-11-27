import { CalendarPlus, ShieldCheck } from "lucide-react";
import type { SupportKind } from "@/types/support";

interface Props { demo: boolean; onSchedule: (kind: SupportKind) => void }
export default function PedagogyOverview({ demo, onSchedule }: Props) {
  return <section className="relative overflow-hidden rounded-3xl border border-border bg-accent p-6 sm:p-8">
    <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-[24px] border-primary/5" />
    <div className="relative flex flex-col justify-between gap-6 xl:flex-row xl:items-start">
      <div className="max-w-3xl space-y-4">
        <p className="school-eyebrow">ESCUTA · APRENDIZAGEM · DIÁLOGO</p>
        <h2 id="pedagogy-title" className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">Núcleo de Pedagogia e Apoio Psicológico</h2>
        <p className="text-base leading-relaxed text-foreground">Acompanhamento socioemocional, orientação de estudos e diálogo com a equipe. Escolha o apoio adequado para cada etapa do desenvolvimento do aluno.</p>
      </div>
      <div className="flex shrink-0 flex-col gap-3 sm:flex-row xl:flex-col"><button type="button" className="school-button" onClick={() => onSchedule("psychology")}><CalendarPlus size={20} aria-hidden="true" />{demo ? "Simular psicóloga" : "Agendar com psicóloga"}</button><button type="button" className="school-button-secondary" onClick={() => onSchedule("school")}><CalendarPlus size={20} aria-hidden="true" />{demo ? "Simular pedagogia" : "Agendar com pedagogia"}</button></div>
    </div>
    <p className="relative mt-6 flex items-start gap-3 border-t border-border pt-5 text-base leading-relaxed"><ShieldCheck size={22} className="mt-1 shrink-0 text-primary" aria-hidden="true" /><span>{demo ? "Demonstração com personagens e horários fictícios. Nenhum profissional recebe mensagens ou pedidos." : "Atendimento humano com canais verificados. O pedido de horário depende de confirmação; a Sofia orienta sobre estudos e não realiza atendimento psicológico."}</span></p>
  </section>;
}
