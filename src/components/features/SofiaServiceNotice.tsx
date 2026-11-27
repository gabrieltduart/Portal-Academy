import { CircleAlert } from "lucide-react";

interface Props { message?: string }
export default function SofiaServiceNotice({ message }: Props) {
  if (!message) return null;
  return <aside role="status" aria-label="Disponibilidade da Sofia" className="flex items-start gap-3 rounded-2xl border border-border bg-secondary p-4 text-foreground">
    <CircleAlert size={22} className="mt-1 shrink-0" aria-hidden="true" />
    <div className="space-y-1"><h2 className="text-lg font-semibold">Consulta em modo básico</h2>
      <p className="text-base leading-relaxed">{message}</p>
      <p className="text-base leading-relaxed">As respostas básicas são automáticas, não geradas por IA. Dados individuais só podem ser consultados quando houver registros escolares vinculados.</p>
      {message.includes("402") && <a href="mailto:contact@onspace.ai" className="inline-flex min-h-11 items-center rounded-lg px-2 text-base font-semibold underline underline-offset-4 hover:bg-card focus-visible:ring-2 focus-visible:ring-ring">Contatar suporte OnSpace</a>}
    </div>
  </aside>;
}
