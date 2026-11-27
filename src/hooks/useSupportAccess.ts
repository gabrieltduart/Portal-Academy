import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { getOwnSupportContacts } from "@/lib/supportApi";

export function useSupportAccess(enabled = true) {
  const { user, recovering } = useAuth();
  const query = useQuery({ queryKey: ["support", "access", user?.id], queryFn: () => getOwnSupportContacts(user!.id), enabled: enabled && !!user && !recovering, retry: false, refetchInterval: enabled ? 60000 : false });
  useEffect(() => { if (enabled && query.error) toast.error(query.error.message); }, [enabled, query.error]);
  return { ...query, contacts: query.data || [], isStaff: enabled && !query.error && !!query.data?.length };
}
