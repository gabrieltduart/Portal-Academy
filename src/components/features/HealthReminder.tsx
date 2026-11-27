import { useState } from "react";
import { HeartPulse, X } from "lucide-react";
import { useHealthCompletion } from "@/hooks/useHealthCompletion";

interface Props { onOpen: (studentId?: string) => void }
export default function HealthReminder({ onOpen }: Props) {
  const query = useHealthCompletion();
  const [dismissed, setDismissed] = useState(false);
  if (dismissed || query.isLoading || query.error || !query.data) return null;
  const missing = query.data.filter(item => !item.completed);
  if (query.data.length && !missing.length) return null;
  const hasStudent = query.data.length > 0;
  return <section aria-labelledby="health-reminder-title" className="relative rounded-2xl border border-border bg-secondary p-4 pr-16 sm:p-6 sm:pr-16">
    <button type="button" aria-label="Dispensar lembrete de saúde nesta visita" onClick={() => setDismissed(true)} className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-xl hover:bg-card focus-visible:ring-2 focus-visible:ring-ring"><X size={20} aria-hidden="true" /></button>
    <h2 id="health-reminder-title" className="flex items-center gap-2 font-heading text-xl font-semibold"><HeartPulse size={24} className="shrink-0" aria-hidden="true" />Vamos ajustar o suporte escolar?</h2>
    <p className="mt-3 max-w-3xl text-base leading-relaxed">{hasStudent ? `Há ${missing.length === 1 ? "uma ficha de saúde ainda não preenchida" : `${missing.length} fichas de saúde ainda não preenchidas`}. Informe necessidades, alergias e recursos de acessibilidade quando desejar. O preenchimento é opcional e não bloqueia seu acesso.` : "Sua conta está pronta. A ficha de saúde poderá ser preenchida quando a escola vincular um aluno real à sua conta; os exemplos acadêmicos não recebem dados de saúde."}</p>
    <button type="button" className="sofia-secondary mt-4" onClick={() => onOpen(missing[0]?.studentId)}>{hasStudent ? "Preencher ficha de saúde" : "Conhecer a ficha de saúde"}</button>
  </section>;
}
