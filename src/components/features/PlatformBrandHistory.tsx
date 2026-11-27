import { useState } from "react";
import { CircleAlert, History, RefreshCw, ShieldCheck } from "lucide-react";
import BrandHistoryEntry from "@/components/features/BrandHistoryEntry";
import BrandHistoryFilterForm from "@/components/forms/BrandHistoryFilterForm";
import { useBrandHistory } from "@/hooks/useBrandHistory";
import { PLATFORM_BRAND_HISTORY_PAGE_SIZE } from "@/constants/platformBrandHistory";

interface Props { authorized: boolean }
export default function PlatformBrandHistory({ authorized }: Props) {
  const [author, setAuthor] = useState("");
  const history = useBrandHistory(authorized, author);
  if (!history.enabled) return null;
  return <section aria-labelledby="brand-history-title" className="school-card space-y-5 p-6 sm:p-8">
    <header className="flex flex-wrap items-start justify-between gap-4"><div className="space-y-2"><p className="flex items-center gap-2 text-base font-medium text-primary"><ShieldCheck size={18} aria-hidden="true" />Acesso restrito</p><h2 id="brand-history-title" className="flex items-center gap-2 font-heading text-2xl font-semibold"><History size={24} aria-hidden="true" />Histórico do nome</h2></div><button type="button" className="school-button-secondary" disabled={history.isFetching} onClick={() => { void history.refetch(); }}><RefreshCw size={18} aria-hidden="true" />{history.isFetching ? "Atualizando…" : "Atualizar"}</button></header>
    <p className="text-base leading-relaxed text-muted-foreground">Mudanças registradas automaticamente desde a ativação do histórico, da mais recente à mais antiga. Datas e horários de Brasília.</p>
    <BrandHistoryFilterForm activeAuthor={author} onApply={setAuthor} />
    <p role="status" className="text-base leading-relaxed text-muted-foreground">{author ? <>Filtro ativo: <strong>{author}</strong>. Somente mudanças de autores com esse nome ou trecho serão exibidas.</> : "Exibindo mudanças de todos os autores."}</p>
    {history.isPending ? <p role="status" className="rounded-xl bg-accent p-4 text-base">{author ? "Buscando o autor no histórico privado…" : "Carregando o histórico privado…"}</p> : history.error ? <div role="alert" className="flex items-start gap-2 rounded-xl border border-border bg-accent p-4 text-base"><CircleAlert size={20} className="mt-1 shrink-0 text-destructive" aria-hidden="true" /><p>{history.error.message} Nenhum registro será exibido enquanto a consulta estiver indisponível.</p></div> : history.entries.length === 0 ? <div className="space-y-2 rounded-xl border border-border bg-accent p-5"><h3 className="text-lg font-semibold">{author ? "Nenhuma mudança encontrada para este autor" : "Nenhuma mudança registrada ainda"}</h3><p className="text-base leading-relaxed">{author ? "Tente outro trecho do nome ou use Limpar filtro para consultar todos os autores. A busca considera o nome registrado no momento da alteração." : "A próxima alteração do nome público aparecerá aqui com autor, data e os dois nomes. Salvar o mesmo nome ou uma prévia não gera registros."}</p></div> : <>
      <ol className="space-y-4" aria-label="Alterações do nome da plataforma">{history.entries.map(entry => <BrandHistoryEntry key={entry.id} entry={entry} />)}</ol>
      <div className="flex flex-wrap items-center justify-between gap-4"><p role="status" className="text-base text-muted-foreground">{history.entries.length} {history.entries.length === 1 ? "alteração carregada" : "alterações carregadas"}{author ? " para o filtro atual" : ""}. Páginas de {PLATFORM_BRAND_HISTORY_PAGE_SIZE} registros.</p>{history.hasNextPage && <button type="button" className="school-button-secondary" disabled={history.isFetching} onClick={() => { void history.fetchNextPage(); }}>{history.isFetchingNextPage ? "Carregando…" : "Carregar mais"}</button>}</div>
    </>}
    <p className="border-t border-border pt-4 text-base leading-relaxed text-muted-foreground">Somente gestores autorizados da marca podem consultar estes registros. Quando o Cloud não fornece uma identidade de conta, o autor aparece como operador do Cloud sem identificação pessoal.</p>
  </section>;
}
