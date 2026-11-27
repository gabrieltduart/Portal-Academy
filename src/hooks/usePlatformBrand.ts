import { useQuery } from "@tanstack/react-query";
import { getPlatformName } from "@/lib/platformBrandApi";
import { DEFAULT_PLATFORM_NAME, PLATFORM_BRAND_KEY } from "@/constants/platformBrand";

export function usePlatformBrand() {
  const query = useQuery({ queryKey: PLATFORM_BRAND_KEY, queryFn: getPlatformName, staleTime: 15000, refetchInterval: 30000, retry: 1 });
  return { ...query, name: query.data || DEFAULT_PLATFORM_NAME };
}
