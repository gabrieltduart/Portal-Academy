import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { ShieldCheck } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useHealthAccess } from "@/hooks/useHealthAccess";
import { getHealthStaffList } from "@/lib/healthApi";
import HealthLoadState from "@/components/features/HealthLoadState";
import HealthStaffDetail from "@/components/features/HealthStaffDetail";

export default function HealthStaffWorkspace() {
  const { user, recovering } = useAuth();
  const access = useHealthAccess();
  const [selectedId, setSelectedId] = useState("");
  const query = useQuery({ queryKey: ["health", "staff-list", user?.id], queryFn: getHealthStaffList, enabled: !!user && !recovering && access.isStaff, retry: false, gcTime: 0, staleTime: 0, refetchInterval: 15000 });
  useEffect(() => { if (query.error) toast.error(query.error.message); }, [query.error]);
  const selected = query.data?.find(item => item.id === selectedId);
  if (!access.isStaff) return null;
  return <section className="space-y-5 rounded-3xl border border-border bg-card p-4 sm:p-6">
    <h2 className="flex items-center gap-2 font-heading text-xl font-semibold"><ShieldCheck size={24} aria-hidden="true" />Saúde e suporte · acesso profissional restrito</h2>
    <p className="text-base leading-relaxed">Somente fichas autorizadas pelo responsável e vinculadas especificamente à sua conta pela escola. Escolha uma ficha para consultar; profissionais não podem editar o preenchimento.</p>
    <button type="button" className="sofia-secondary" disabled={query.isFetching} onClick={() => { void query.refetch(); }}>Atualizar autorizações</button>
    <HealthLoadState loading={query.isLoading} error={query.error} onRetry={() => { void query.refetch(); }} />
    {!query.isLoading && !query.error && !query.data?.length && <p className="rounded-xl bg-background p-4 text-base leading-relaxed">Nenhuma ficha compartilhada com sua conta. Ter acesso à equipe ou ao atendimento psicológico não concede acesso às informações de saúde.</p>}
    {!query.error && !!query.data?.length && <div className="space-y-2">
      <label htmlFor="health-staff-sheet" className="block text-base font-semibold">Ficha autorizada</label>
      <select id="health-staff-sheet" value={selected?.id || ""} onChange={event => setSelectedId(event.target.value)} className="min-h-12 w-full rounded-xl border border-input bg-background p-3 text-base focus-visible:ring-2 focus-visible:ring-ring">
        <option value="">Selecione para consultar</option>{query.data.map(item => <option key={item.id} value={item.id}>{item.studentName} · responsável: {item.parentName}</option>)}
      </select>
    </div>}
    {!query.error && selected && <HealthStaffDetail key={selected.id} item={selected} />}
  </section>;
}
