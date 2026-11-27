import { CircleAlert } from "lucide-react";

interface Props { loading?: boolean; error?: Error | null; onRetry: () => void }
export default function HealthLoadState({ loading, error, onRetry }: Props) {
  if (loading) return <p role="status" className="rounded-xl bg-muted p-4 text-base">Carregando informações com acesso restrito…</p>;
  if (!error) return null;
  return <section role="alert" className="space-y-3 rounded-xl border border-border bg-muted p-4">
    <p className="flex items-start gap-2 text-base leading-relaxed"><CircleAlert size={20} className="mt-1 shrink-0" aria-hidden="true" />{error.message}</p>
    <button type="button" className="sofia-secondary" onClick={onRetry}>Tentar novamente</button>
  </section>;
}
