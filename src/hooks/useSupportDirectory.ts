import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { getSupportDirectory } from "@/lib/supportApi";
import { matchesSupportChannel } from "@/lib/supportDirectory";
import type { SupportKind } from "@/types/support";

export function useSupportDirectory(kind: SupportKind, pedagogicalOnly = false) {
  const { user, recovering } = useAuth();
  const query = useQuery({ queryKey: ["support", "directory", user?.id], queryFn: getSupportDirectory, enabled: !!user && !recovering, retry: false, refetchInterval: 60000 });
  useEffect(() => { if (query.error) toast.error(query.error.message); }, [query.error]);
  const contacts = (query.data || []).filter(contact => contact.active && contact.verified && contact.user_id !== user?.id && matchesSupportChannel(contact, kind, pedagogicalOnly));
  return { ...query, contacts };
}
