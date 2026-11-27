import { supabase } from "@/lib/api";
import { platformBrandHistoryFilterSchema, platformBrandHistorySchema } from "@/lib/platformBrandHistory";
import { PLATFORM_BRAND_HISTORY_PAGE_SIZE } from "@/constants/platformBrandHistory";
import type { PlatformBrandHistoryEntry } from "@/types/platformBrand";

export async function getPlatformBrandHistory(beforeId: number | null, authorName: string, signal?: AbortSignal): Promise<PlatformBrandHistoryEntry[]> {
  const { author } = platformBrandHistoryFilterSchema.parse({ author: authorName });
  const request = supabase.rpc("get_portal_brand_history", {
    p_before_id: beforeId, p_limit: PLATFORM_BRAND_HISTORY_PAGE_SIZE, p_author_name: author,
  });
  if (signal) request.abortSignal(signal);
  const { data, error } = await request;
  if (error) throw new Error(error.code === "42501"
    ? "Sua conta não está autorizada a consultar o histórico da marca."
    : error.code === "22023" ? "O filtro ou a página são inválidos. Limpe a busca e tente novamente."
    : "Não foi possível carregar o histórico da marca. Verifique sua conexão e tente novamente.");
  const result = platformBrandHistorySchema.array().safeParse(data);
  if (!result.success) throw new Error("O histórico retornou dados inválidos. Tente novamente ou contate o responsável pelo projeto.");
  return result.data;
}
