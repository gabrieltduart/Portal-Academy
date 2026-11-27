import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { getHealthGrants } from "@/lib/healthApi";

export function useHealthAccess(enabled = true) {
  const { user, recovering } = useAuth();
  const query = useQuery({ queryKey: ["health", "access", user?.id], queryFn: () => getHealthGrants(user!.id), enabled: enabled && !!user && !recovering, retry: false, gcTime: 0, refetchInterval: enabled ? 60000 : false });
  useEffect(() => { if (enabled && query.error) toast.error(query.error.message); }, [enabled, query.error]);
  return { ...query, isStaff: enabled && !query.error && !!query.data?.length };
}
