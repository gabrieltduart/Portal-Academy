import { HeartHandshake, School, ShieldCheck } from "lucide-react";
import type { SupportKind } from "@/types/support";

interface Props { kind: SupportKind; pedagogicalOnly?: boolean }
export default function SupportOverview({ kind, pedagogicalOnly = false }: Props) {
  const psychology = kind === "psychology";
  const Icon = psychology ? HeartHandshake : School;
  const title = psychology ? "Um espaço para buscar apoio profissional" : pedagogicalOnly ? "Uma conversa sobre aprendizagem" : "Mais perto de quem acompanha seu filho";
  const description = psychology ? "Solicite um horário com um psicólogo verificado e use as mensagens para combinar o atendimento. Este serviço é humano e não é realizado pela Sofia." : pedagogicalOnly ? "Selecione um canal de coordenação ou de professores para conversar sobre a aprendizagem. Escolha um horário publicado para solicitar orientação pedagógica, ou envie uma mensagem à pessoa responsável." : "Converse em particular com professores, coordenação ou secretaria. Escolha um horário publicado para solicitar uma reunião ou envie uma mensagem à equipe.";
  return <section className="relative overflow-hidden rounded-3xl border border-border bg-accent p-6 sm:p-8">
    <div className="flex flex-wrap items-start justify-between gap-6"><div className="max-w-2xl space-y-3"><p className="flex items-center gap-2 text-base font-semibold"><Icon size={24} aria-hidden="true" />{psychology ? "Cuidado e acolhimento" : pedagogicalOnly ? "Orientação pedagógica" : "Diálogo entre família e escola"}</p><h2 className="font-heading text-2xl font-bold sm:text-3xl">{title}</h2><p className="text-base leading-relaxed">{description}</p></div><span className="inline-flex items-center gap-2 rounded-xl border border-border bg-card p-3 text-base font-medium"><ShieldCheck size={20} aria-hidden="true" />Conversa individual</span></div>
    <p className="mt-6 border-t border-border pt-4 text-base leading-relaxed">{psychology ? "Profissionais, CRP e agenda precisam ser verificados e ativados pela escola. Uma solicitação só vira atendimento após confirmação." : "A equipe precisa estar vinculada pela escola para receber pedidos e responder. Reuniões são confirmadas pela pessoa responsável; não há respostas automáticas."}</p>
  </section>;
}
