import { useEffect, useMemo } from "react";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { getPlatformBrandHistory } from "@/lib/platformBrandHistoryApi";
import { brandHistoryQueryKey, nextBrandHistoryCursor } from "@/lib/platformBrandHistory";
import { PLATFORM_BRAND_HISTORY_KEY, PLATFORM_BRAND_HISTORY_PAGE_SIZE } from "@/constants/platformBrandHistory";

export function useBrandHistory(authorized: boolean, authorName: string) {
  const { user, loading, recovering } = useAuth();
  const client = useQueryClient();
  const enabled = authorized && !!user && !loading && !recovering;
  const query = useInfiniteQuery({
    // A changed author creates a fresh first page; old results are never used as placeholders.
    queryKey: brandHistoryQueryKey(user?.id, authorName),
    queryFn: ({ pageParam, signal }) => getPlatformBrandHistory(pageParam, authorName, signal),
    initialPageParam: null as number | null,
    getNextPageParam: page => nextBrandHistoryCursor(page, PLATFORM_BRAND_HISTORY_PAGE_SIZE),
    enabled, retry: false, staleTime: 0, gcTime: 0, refetchInterval: enabled ? 30000 : false,
  });
  useEffect(() => {
    if (!enabled) {
      void client.cancelQueries({ queryKey: PLATFORM_BRAND_HISTORY_KEY });
      client.removeQueries({ queryKey: PLATFORM_BRAND_HISTORY_KEY });
    }
  }, [enabled, client]);
  useEffect(() => {
    if (!query.error) return;
    toast.error(query.error.message);
    void client.invalidateQueries({ queryKey: ["portal", "brand-permission", user?.id] });
  }, [query.error, client, user?.id]);
  const entries = useMemo(() => enabled && !query.error ? query.data?.pages.flat() || [] : [], [enabled, query.error, query.data]);
  return { ...query, entries, enabled };
}
