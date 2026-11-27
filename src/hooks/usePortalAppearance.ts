import { useQuery } from "@tanstack/react-query";
import { getPortalAppearance, getLogoPublicUrl } from "@/lib/appearanceApi";
import { DEFAULT_PORTAL_APPEARANCE, PORTAL_APPEARANCE_KEY } from "@/constants/portalAppearance";

export function usePortalAppearance() {
  const query = useQuery({ queryKey: PORTAL_APPEARANCE_KEY, queryFn: getPortalAppearance, staleTime: 15000, refetchInterval: 30000, retry: 1 });
  const settings = query.data || DEFAULT_PORTAL_APPEARANCE;
  return { ...query, settings, logoUrl: getLogoPublicUrl(settings.logo_path) };
}
