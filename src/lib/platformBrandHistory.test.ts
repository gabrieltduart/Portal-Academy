import { assertSchoolCheck } from "@/lib/schoolaiTestAssertions";
import { brandHistoryQueryKey, formatBrandHistoryDate, nextBrandHistoryCursor, normalizeBrandHistoryAuthor, platformBrandHistoryFilterSchema, platformBrandHistorySchema } from "@/lib/platformBrandHistory";
import type { PlatformBrandHistoryEntry } from "@/types/platformBrand";

export function runPlatformBrandHistoryChecks(): string {
  const entry: PlatformBrandHistoryEntry = { id: 2, user_id: "00000000-0000-4000-8000-000000000001", author_name: "Gestora da marca", source: "account", previous_name: "Portal Academy", new_name: "Minha Escola", created_at: "2026-11-09T15:30:00+00:00" };
  assertSchoolCheck(platformBrandHistorySchema.safeParse(entry).success, "A named authenticated actor is accepted.");
  assertSchoolCheck(platformBrandHistorySchema.safeParse({ ...entry, user_id: null, source: "cloud", author_name: "Operador do Cloud (identidade não fornecida)" }).success, "An unidentified Cloud actor is represented honestly.");
  assertSchoolCheck(!platformBrandHistorySchema.safeParse({ ...entry, created_at: "invalid" }).success, "Invalid dates are rejected.");
  assertSchoolCheck(!platformBrandHistorySchema.safeParse({ ...entry, source: "client" }).success, "Unknown audit sources are rejected.");
  assertSchoolCheck(!platformBrandHistorySchema.safeParse({ ...entry, id: -1 }).success, "Invalid cursor IDs are rejected.");
  assertSchoolCheck(!platformBrandHistorySchema.safeParse({ ...entry, id: Number.MAX_SAFE_INTEGER + 1 }).success, "Unsafe numeric cursor IDs are rejected.");
  assertSchoolCheck(!platformBrandHistorySchema.safeParse({ ...entry, new_name: entry.previous_name }).success, "An unchanged name is not an audit change.");
  assertSchoolCheck(formatBrandHistoryDate(entry.created_at).includes("12:30:00"), "UTC dates are displayed in Brasília time.");
  assertSchoolCheck(nextBrandHistoryCursor([], 20) === undefined, "An empty history has no next page.");
  assertSchoolCheck(nextBrandHistoryCursor([entry], 20) === undefined, "A partial page has no next cursor.");
  assertSchoolCheck(nextBrandHistoryCursor([entry, { ...entry, id: 1 }], 2) === 1, "A complete page uses its last ID as the cursor.");
  assertSchoolCheck(platformBrandHistoryFilterSchema.parse({ author: "" }).author === "", "An empty search includes all authors.");
  assertSchoolCheck(platformBrandHistoryFilterSchema.parse({ author: "  Maria   Souza  " }).author === "Maria Souza", "Search spaces are normalized before the server request.");
  assertSchoolCheck(platformBrandHistoryFilterSchema.safeParse({ author: "João & Ana" }).success, "Author names may contain accents and punctuation.");
  assertSchoolCheck(platformBrandHistoryFilterSchema.parse({ author: "%_" }).author === "%_", "Percent and underscore remain literal search characters.");
  assertSchoolCheck(!platformBrandHistoryFilterSchema.safeParse({ author: "A".repeat(161) }).success, "Oversized author searches are rejected.");
  assertSchoolCheck(!platformBrandHistoryFilterSchema.safeParse({ author: "Maria\nSouza" }).success, "Control characters in search input are rejected.");
  assertSchoolCheck(!platformBrandHistoryFilterSchema.safeParse({ author: "Maria\u0000" }).success, "Null characters are rejected.");
  assertSchoolCheck(normalizeBrandHistoryAuthor("   ") === "", "Blank search resets to all authors.");
  assertSchoolCheck(JSON.stringify(brandHistoryQueryKey("manager-a", "Maria")) !== JSON.stringify(brandHistoryQueryKey("manager-a", "Ana")), "A new author gets a separate query and a fresh initial cursor.");
  assertSchoolCheck(JSON.stringify(brandHistoryQueryKey("manager-a", "Maria")) !== JSON.stringify(brandHistoryQueryKey("manager-b", "Maria")), "Filtered caches are isolated by authenticated account.");
  assertSchoolCheck(JSON.stringify(brandHistoryQueryKey("manager-a", " Maria  Souza ")) === JSON.stringify(brandHistoryQueryKey("manager-a", "Maria Souza")), "Equivalent normalized filters use the same query key.");
  return "Verificações do histórico da marca e do filtro por autor concluídas.";
}
