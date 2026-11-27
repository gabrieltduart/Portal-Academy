import { useEffect, useState } from "react";
import { CheckCircle2, MonitorPlay, RotateCcw } from "lucide-react";
import { usePresentation } from "@/hooks/usePresentation";
import { PRESENTATION_CHECKS, createPresentationState } from "@/constants/presentation";

interface Props { active: boolean; tab: string; onToggle: (active: boolean) => void; onOpen: (tab: string) => void }
export default function PresentationBar({ active, tab, onToggle, onOpen }: Props) {
  const { state, setState, markChecked, reset } = usePresentation();
  const [confirmReset, setConfirmReset] = useState(false);
  useEffect(() => {
    if (!active) { setState(createPresentationState()); return; }
    setState(previous => previous.visited.includes(tab) ? previous : { ...previous, visited: [...previous.visited, tab] });
  }, [active, tab, setState]);
  return <section aria-label="Origem dos dados e simulação opcional" className={`space-y-4 rounded-2xl border p-4 sm:p-6 ${active ? "border-ring bg-accent" : "border-border bg-card"}`}>
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="max-w-3xl space-y-2"><h2 className="flex items-center gap-2 font-heading text-xl font-semibold"><MonitorPlay size={22} aria-hidden="true" />{active ? "Simulação para testar as abas" : "Registros reais · simulação opcional"}</h2>
        <p className="text-base leading-relaxed">{active ? "Dados fictícios e interações locais. Pedidos, mensagens, saúde e avisos não são enviados nem salvos no banco; tudo é descartado ao sair ou reiniciar. Não digite informações reais." : "O painel usa somente os registros vinculados à sua conta. Se ainda não houver dados, a pendência será informada. Você pode testar as abas com exemplos, em um modo separado."}</p></div>
      <button type="button" className="sofia-secondary" aria-pressed={active} onClick={() => onToggle(!active)}>{active ? "Voltar aos registros reais" : "Ativar simulação com exemplos"}</button>
    </div>
    {active && <details className="border-t border-border pt-3">
      <summary className="flex min-h-11 cursor-pointer flex-wrap items-center gap-2 rounded-lg text-base font-semibold focus-visible:ring-2 focus-visible:ring-ring"><CheckCircle2 size={20} aria-hidden="true" />Roteiro de testes · {state.checked.length} / {PRESENTATION_CHECKS.length} conferidos por você</summary>
      <p className="my-3 text-base leading-relaxed">Abra cada aba e teste seus controles. “Visitada” não significa aprovada; marque apenas depois de conferir. O PDF é marcado quando o download é gerado.</p>
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">{PRESENTATION_CHECKS.map(item => <button type="button" key={item.id} className="sofia-secondary justify-between text-left" onClick={() => onOpen(item.id === "pdf" ? "sofia" : item.id)}><span>{item.label}</span><span className="text-sm">{state.checked.includes(item.id) ? "Conferida" : state.visited.includes(item.id) ? "Visitada" : "Abrir"}</span></button>)}</div>
      <div className="mt-4 flex flex-wrap gap-3"><button type="button" className="sofia-secondary" disabled={state.checked.includes(tab)} onClick={() => markChecked(tab)}>Marcar esta aba como conferida</button><button type="button" className="sofia-secondary" onClick={() => setConfirmReset(!confirmReset)}><RotateCcw size={18} aria-hidden="true" />Reiniciar exemplos</button></div>
      {confirmReset && <div role="group" aria-label="Confirmar reinício" className="mt-4 space-y-3 rounded-xl bg-card p-4"><p className="text-base">Descartar todos os testes locais e começar novamente?</p><button type="button" className="sofia-secondary" onClick={() => { reset(); setConfirmReset(false); }}>Sim, reiniciar a demonstração</button></div>}
    </details>}
  </section>;
}
