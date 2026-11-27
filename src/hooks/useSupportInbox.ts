import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { getSupportInbox } from "@/lib/supportApi";

export function useSupportInbox(contactId?: string) {
  const { user, recovering } = useAuth();
  const query = useQuery({ queryKey: ["support", "inbox", user?.id, contactId], queryFn: () => getSupportInbox(contactId!), enabled: !!user && !recovering && !!contactId, retry: false, refetchInterval: 15000 });
  useEffect(() => { if (query.error) toast.error(query.error.message); }, [query.error]);
  return query;
}
