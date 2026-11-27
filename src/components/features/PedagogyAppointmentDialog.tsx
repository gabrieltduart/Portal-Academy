import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import SupportErrorBoundary from "@/components/features/SupportErrorBoundary";
import SofiaErrorBoundary from "@/components/features/SofiaErrorBoundary";
import type { PedagogyDialogState } from "@/types/pedagogy";
import type { SupportKind } from "@/types/support";

const SupportWorkspace = lazy(() => import("@/components/features/SupportWorkspace"));
const PedagogyDemoSupport = lazy(() => import("@/components/features/PedagogyDemoSupport"));
const PedagogyStudyChat = lazy(() => import("@/components/features/PedagogyStudyChat"));
const PedagogyStudyDemo = lazy(() => import("@/components/features/PedagogyStudyDemo"));
interface Props { action: PedagogyDialogState; demo: boolean; onClose: () => void }
export default function PedagogyAppointmentDialog({ action, demo, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [kind, setKind] = useState<SupportKind>(action.kind);
  const study = action.mode === "study";
  useEffect(() => {
    const element = dialog.current;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    element?.showModal(); document.body.style.overflow = "hidden";
    return () => { element?.close(); document.body.style.overflow = previousOverflow; previousFocus?.focus(); };
  }, []);
  return <dialog ref={dialog} aria-labelledby="pedagogy-dialog-title" aria-modal="true" onCancel={event => { event.preventDefault(); onClose(); }} className="escolaai m-auto max-h-[92dvh] w-[calc(100%_-_32px)] max-w-6xl overflow-y-auto rounded-3xl border border-border bg-background p-4 text-foreground shadow-xl backdrop:bg-foreground/40 sm:p-6">
    <header className="mb-5 flex items-start justify-between gap-4"><div className="space-y-2"><p className="school-eyebrow">{demo ? "DEMONSTRAÇÃO · SEM ENVIO EXTERNO" : "NÚCLEO DE APOIO"}</p><h2 id="pedagogy-dialog-title" className="font-heading text-2xl font-semibold">{study ? "Orientação de estudos com Sofia" : action.mode === "message" ? "Converse com a equipe" : kind === "psychology" ? "Agendar com psicóloga" : "Agendar com a equipe pedagógica"}</h2></div><button type="button" autoFocus className="school-button-secondary h-12 w-12 shrink-0 p-0" onClick={onClose} aria-label="Fechar núcleo de apoio"><X size={22} aria-hidden="true" /></button></header>
    {!study && <div role="group" aria-label="Escolha o canal de apoio" className="mb-6 flex flex-wrap gap-3">{(["school", "psychology"] as const).map(channel => <button key={channel} type="button" aria-pressed={kind === channel} className={cn("school-button-secondary", kind === channel && "bg-accent ring-1 ring-ring text-primary")} onClick={() => setKind(channel)}>{channel === "school" ? "Pedagogia · coordenação e professores" : "Psicologia escolar"}</button>)}</div>}
    <Suspense fallback={<p role="status" className="school-card text-base">Carregando o canal selecionado…</p>}>
      {study ? <SofiaErrorBoundary>{demo ? <PedagogyStudyDemo /> : <PedagogyStudyChat />}</SofiaErrorBoundary> : <SupportErrorBoundary key={kind}>{demo ? <PedagogyDemoSupport key={kind} kind={kind} initialMode={action.mode === "message" ? "message" : "booking"} /> : <SupportWorkspace key={kind} kind={kind} pedagogicalOnly={kind === "school"} initialMode={action.mode === "message" ? "message" : "booking"} />}</SupportErrorBoundary>}
    </Suspense>
  </dialog>;
}
