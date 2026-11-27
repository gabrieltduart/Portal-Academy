import PresentationSupportWorkspace from "@/components/features/PresentationSupportWorkspace";
import PresentationAppointments from "@/components/features/PresentationAppointments";
import PresentationConversation from "@/components/features/PresentationConversation";
import type { SupportKind } from "@/types/support";

interface Props { kind: SupportKind; initialMode: "booking" | "message" }
export default function PedagogyDemoSupport({ kind, initialMode }: Props) {
  return <div className="space-y-6">
    <PresentationSupportWorkspace kind={kind} initialMode={initialMode} />
    <details className="school-card space-y-4 p-5"><summary className="min-h-12 cursor-pointer rounded-lg py-3 text-base font-semibold focus-visible:ring-2 focus-visible:ring-ring">Simular resposta da equipe neste canal</summary><div className="mt-4 space-y-5"><p className="text-base leading-relaxed text-muted-foreground">Somente demonstração: confirme ou recuse o pedido e responda como um personagem. No modo real, essas ações exigem uma conta profissional autorizada.</p><PresentationAppointments kind={kind} staff /><PresentationConversation kind={kind} staff /></div></details>
  </div>;
}
