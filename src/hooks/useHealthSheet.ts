import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { getHealthSheet } from "@/lib/healthApi";

export function useHealthSheet(studentId?: string, sheetId?: string) {
  const { user, recovering } = useAuth();
  const query = useQuery({ queryKey: ["health", "sheet", user?.id, studentId, sheetId],
    queryFn: () => getHealthSheet(studentId!, sheetId), enabled: !!user && !recovering && !!studentId,
    retry: false, gcTime: 0, staleTime: 0, refetchOnWindowFocus: !!sheetId, refetchInterval: sheetId ? 15000 : false,
  });
  useEffect(() => { if (query.error) toast.error(query.error.message); }, [query.error]);
  return query;
}
