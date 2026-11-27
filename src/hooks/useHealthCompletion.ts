import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { getHealthCompletion } from "@/lib/healthApi";

export function useHealthCompletion() {
  const { user, recovering } = useAuth();
  const query = useQuery({ queryKey: ["health", "completion", user?.id], queryFn: getHealthCompletion, enabled: !!user && !recovering, retry: false, gcTime: 0, refetchInterval: 60000 });
  useEffect(() => { if (query.error) toast.error("Não foi possível verificar o preenchimento da ficha. Abra Saúde e suporte escolar para tentar novamente."); }, [query.error]);
  return query;
}
