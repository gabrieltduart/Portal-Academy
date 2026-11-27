import { assertSchoolCheck } from "@/lib/schoolaiTestAssertions";
import { platformNameSchema } from "@/lib/platformBrandApi";
import { DEFAULT_PLATFORM_NAME } from "@/constants/platformBrand";

// Native browser TypeScript checks, without an additional test dependency.
export function runPlatformBrandChecks(): string {
  assertSchoolCheck(DEFAULT_PLATFORM_NAME === "Portal Academy", "The initial platform name is preserved.");
  assertSchoolCheck(platformNameSchema.safeParse({ name: "Portal Academy" }).success, "The existing name is accepted.");
  assertSchoolCheck(platformNameSchema.parse({ name: "  Minha   Escola  " }).name === "Minha Escola", "Spaces are normalized.");
  assertSchoolCheck(platformNameSchema.safeParse({ name: "Educação & Família" }).success, "Accents and punctuation are accepted.");
  assertSchoolCheck(!platformNameSchema.safeParse({ name: " " }).success, "A blank name is rejected.");
  assertSchoolCheck(!platformNameSchema.safeParse({ name: "A" }).success, "A one-character name is rejected.");
  assertSchoolCheck(!platformNameSchema.safeParse({ name: "A".repeat(61) }).success, "Names over 60 characters are rejected.");
  assertSchoolCheck(!platformNameSchema.safeParse({ name: "Minha\nEscola" }).success, "Newlines are rejected.");
  assertSchoolCheck(!platformNameSchema.safeParse({ name: "Minha\u0000Escola" }).success, "Control characters are rejected.");
  return "Verificações do nome da plataforma concluídas.";
}
