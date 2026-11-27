import { BarChart3, ClipboardList, Lightbulb, CalendarDays, CalendarCheck, type LucideIcon } from "lucide-react";

interface Props { onSend: (text: string) => boolean; disabled: boolean; periodKind: "month" | "quarter"; general?: boolean }
interface Reply { label: string; text: string; Icon: LucideIcon }
export default function SofiaQuickReplies({ onSend, disabled, periodKind, general = false }: Props) {
  const questions: Reply[] = general ? [
    { label: "Rotina de estudos", text: "Como organizar uma rotina de estudos em casa?", Icon: CalendarDays },
    { label: "Apoio à aprendizagem", text: "Como posso ajudar nas matérias mais difíceis?", Icon: Lightbulb },
    { label: "Acessar o boletim", text: "Como vincular meu filho à conta para acompanhar o boletim?", Icon: ClipboardList },
  ] : [
    { label: "Resumo do período", text: `Qual é o resumo geral deste ${periodKind === "month" ? "mês" : "trimestre"}?`, Icon: BarChart3 },
    { label: "Tarefas pendentes", text: "Quais tarefas estão pendentes?", Icon: ClipboardList },
    { label: "Apoio nos estudos", text: "Como posso ajudar nas matérias mais difíceis?", Icon: Lightbulb },
    { label: "Próximas provas", text: "Quais são as próximas provas?", Icon: CalendarDays },
    { label: "Faltas registradas", text: "Quantas faltas foram registradas e em quais datas?", Icon: CalendarCheck },
  ];
  return <details aria-label="Atalhos de perguntas" className="rounded-xl border border-border bg-background px-3" open>
    <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium">Ou escolha uma pergunta rápida</summary>
    <div className="flex flex-wrap gap-2 pb-3">{questions.map(({ label, text, Icon }) => <button type="button" key={text} onClick={() => onSend(text)} disabled={disabled} aria-label={text} title={text} className="sofia-secondary !rounded-full !px-3 !py-2 !text-sm"><Icon size={16} className="shrink-0" aria-hidden="true" />{label}</button>)}</div>
  </details>;
}
