import { HeartPulse } from "lucide-react";
import { usePresentation } from "@/hooks/usePresentation";

interface Props { onOpen: () => void }
export default function PresentationHealthReminder({ onOpen }: Props) {
  const { state } = usePresentation();
  if (state.health) return null;
  return <aside className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 sm:p-6"><div className="max-w-3xl space-y-2"><h2 className="flex items-center gap-2 text-lg font-semibold"><HeartPulse size={22} aria-hidden="true" />Lembrete de saúde · exemplo do primeiro acesso</h2><p className="text-base leading-relaxed">Teste o preenchimento opcional da ficha de Alex usando informações fictícias. O lembrete desaparece nesta sessão depois de salvar o exemplo.</p></div><button type="button" className="sofia-secondary" onClick={onOpen}>Testar ficha de saúde</button></aside>;
}
