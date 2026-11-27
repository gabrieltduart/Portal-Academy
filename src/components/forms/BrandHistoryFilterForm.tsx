import { useEffect, useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, Search, X } from "lucide-react";
import { platformBrandHistoryFilterSchema, type BrandHistoryFilterValues } from "@/lib/platformBrandHistory";
import { PLATFORM_BRAND_AUTHOR_MAX_LENGTH } from "@/constants/platformBrandHistory";

interface Props { activeAuthor: string; onApply: (author: string) => void }
export default function BrandHistoryFilterForm({ activeAuthor, onApply }: Props) {
  const id = useId();
  const form = useForm<BrandHistoryFilterValues>({ resolver: zodResolver(platformBrandHistoryFilterSchema), defaultValues: { author: activeAuthor } });
  useEffect(() => { form.reset({ author: activeAuthor }); }, [activeAuthor, form.reset]);
  const error = form.formState.errors.author?.message;
  const draft = form.watch("author");
  const submit = form.handleSubmit(values => { form.reset(values); onApply(values.author); });
  const clear = () => { form.reset({ author: "" }); onApply(""); };
  return <form noValidate onSubmit={submit} role="search" aria-label="Filtrar o histórico privado por autor" className="space-y-3 rounded-xl border border-border bg-background p-4 sm:p-5">
    <label htmlFor={`${id}-author`} className="block text-base font-semibold">Buscar pelo nome do autor</label>
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <div className="relative min-w-0 flex-1"><Search size={18} className="pointer-events-none absolute left-3 top-4 text-muted-foreground" aria-hidden="true" /><input id={`${id}-author`} type="search" className="school-field pl-10" placeholder="Digite o nome ou parte dele" maxLength={PLATFORM_BRAND_AUTHOR_MAX_LENGTH} autoComplete="off" {...form.register("author")} aria-invalid={!!error} aria-describedby={`${id}-help${error ? ` ${id}-error` : ""}`} /></div>
      <button type="submit" className="school-button-secondary" disabled={!form.formState.isDirty}><Search size={18} aria-hidden="true" />Buscar</button>
      <button type="button" className="school-button-secondary" disabled={!activeAuthor && !draft} onClick={clear}><X size={18} aria-hidden="true" />Limpar filtro</button>
    </div>
    <p id={`${id}-help`} className="text-base leading-relaxed text-muted-foreground">A busca considera o nome registrado na mudança, sem diferenciar maiúsculas de minúsculas. Deixe vazio para ver todos os autores.</p>
    {error && <p id={`${id}-error`} role="alert" className="flex items-start gap-2 text-base text-destructive"><CircleAlert size={20} className="shrink-0" aria-hidden="true" />{error}</p>}
  </form>;
}
