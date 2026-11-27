import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { getSupportAppointments } from "@/lib/supportApi";

export function useSupportAppointments() {
  const { user, recovering } = useAuth();
  const query = useQuery({ queryKey: ["support", "appointments", user?.id], queryFn: () => getSupportAppointments(user!.id), enabled: !!user && !recovering, retry: false, refetchInterval: 30000 });
  useEffect(() => { if (query.error) toast.error(query.error.message); }, [query.error]);
  return query;
}
