import { z } from "zod";
import { PLATFORM_BRAND_AUTHOR_MAX_LENGTH, PLATFORM_BRAND_HISTORY_KEY } from "@/constants/platformBrandHistory";
import type { PlatformBrandHistoryEntry } from "@/types/platformBrand";

export function normalizeBrandHistoryAuthor(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}
export const platformBrandHistoryFilterSchema = z.object({
  author: z.string().max(PLATFORM_BRAND_AUTHOR_MAX_LENGTH, "Use até 160 caracteres para buscar o autor.")
    .refine(value => !/[\u0000-\u001f\u007f-\u009f]/.test(value), "Informe o nome sem quebras de linha ou caracteres de controle.")
    .transform(normalizeBrandHistoryAuthor),
});
export type BrandHistoryFilterValues = z.infer<typeof platformBrandHistoryFilterSchema>;
export function brandHistoryQueryKey(userId: string | undefined, author: string) {
  return [...PLATFORM_BRAND_HISTORY_KEY, userId, normalizeBrandHistoryAuthor(author)] as const;
}

export const platformBrandHistorySchema: z.ZodType<PlatformBrandHistoryEntry> = z.object({
  id: z.number().int().positive().safe(),
  user_id: z.string().uuid().nullable(),
  author_name: z.string().min(1).max(160),
  source: z.enum(["account", "cloud"]),
  previous_name: z.string().min(1),
  new_name: z.string().min(1),
  created_at: z.string().datetime({ offset: true }),
}).refine(entry => entry.previous_name !== entry.new_name, "O registro deve representar uma mudança de nome.");
const historyDate = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "medium", timeStyle: "medium", timeZone: "America/Sao_Paulo",
});
export function formatBrandHistoryDate(value: string): string {
  return historyDate.format(new Date(value));
}
export function nextBrandHistoryCursor(entries: PlatformBrandHistoryEntry[], pageSize: number): number | undefined {
  return entries.length === pageSize ? entries[entries.length - 1]?.id : undefined;
}
