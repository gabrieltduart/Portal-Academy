import { ArrowRight, UserRound } from "lucide-react";
import { formatBrandHistoryDate } from "@/lib/platformBrandHistory";
import type { PlatformBrandHistoryEntry } from "@/types/platformBrand";

interface Props { entry: PlatformBrandHistoryEntry }
export default function BrandHistoryEntry({ entry }: Props) {
  return <li className="space-y-4 rounded-xl border border-border bg-background p-4 sm:p-5">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0 space-y-1"><p className="flex items-start gap-2 text-base font-semibold"><UserRound size={20} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" /><span className="[overflow-wrap:anywhere]">{entry.author_name}</span></p><p className="text-base text-muted-foreground">{entry.source === "cloud" ? "Alteração pelo Cloud" : "Conta autenticada"}</p></div>
      <time dateTime={entry.created_at} className="text-base text-muted-foreground">{formatBrandHistoryDate(entry.created_at)}</time>
    </div>
    <dl className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
      <div className="min-w-0 space-y-1"><dt className="text-base text-muted-foreground">Nome anterior</dt><dd className="text-lg font-semibold [overflow-wrap:anywhere]">{entry.previous_name}</dd></div>
      <ArrowRight size={22} className="hidden text-primary sm:block" aria-hidden="true" />
      <div className="min-w-0 space-y-1"><dt className="text-base text-muted-foreground">Novo nome</dt><dd className="text-lg font-semibold text-primary [overflow-wrap:anywhere]">{entry.new_name}</dd></div>
    </dl>
  </li>;
}
