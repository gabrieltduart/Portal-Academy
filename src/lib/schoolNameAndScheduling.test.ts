import { schoolNameSchema } from "@/lib/schoolSettingsSchemas";
import { matchesSupportChannel } from "@/lib/supportDirectory";
import { SCHOOL_NAV } from "@/constants/schoolaiNavigation";
import { assertSchoolCheck } from "@/lib/schoolaiTestAssertions";
import type { SupportContact } from "@/types/support";

// Optional dependency-free checks. This suite does not call Cloud, book appointments or rename a real school.
export function runSchoolNameAndSchedulingChecks(): string {
  assertSchoolCheck(schoolNameSchema.parse({ name: "  Escola   Horizonte  " }).name === "Escola Horizonte", "Normalize school names.");
  assertSchoolCheck(schoolNameSchema.parse({ name: "Colégio São João" }).name === "Colégio São João", "Preserve accented names.");
  assertSchoolCheck(!schoolNameSchema.safeParse({ name: " " }).success, "Reject empty names.");
  assertSchoolCheck(!schoolNameSchema.safeParse({ name: "A" }).success, "Reject one-character names.");
  assertSchoolCheck(!schoolNameSchema.safeParse({ name: "x".repeat(121) }).success, "Reject names beyond 120 characters.");
  assertSchoolCheck(!schoolNameSchema.safeParse({ name: "Escola\nHorizonte" }).success, "Reject line breaks.");
  assertSchoolCheck(!schoolNameSchema.safeParse({ name: "Escola\u0000" }).success, "Reject control characters.");
  assertSchoolCheck(schoolNameSchema.safeParse({ name: "x".repeat(120) }).success, "Allow 120 characters.");
  const tab = SCHOOL_NAV.find(item => item.id === "escola");
  assertSchoolCheck(!!tab && tab.roles.length === 1 && tab.roles[0] === "admin", "School settings navigation must be administrator-only.");
  const contact: SupportContact = { id: "00000000-0000-4000-8000-000000000001", user_id: "00000000-0000-4000-8000-000000000002", display_name: "Contato fictício", school_name: "Escola fictícia", role: "psychologist", crp: null, description: "Teste local", active: true, verified: true };
  assertSchoolCheck(matchesSupportChannel(contact, "psychology"), "Psychology lists psychologists.");
  assertSchoolCheck(!matchesSupportChannel(contact, "school", true), "Psychology is not a pedagogical channel.");
  assertSchoolCheck(matchesSupportChannel({ ...contact, role: "coordinator" }, "school", true), "Pedagogy lists coordination.");
  assertSchoolCheck(matchesSupportChannel({ ...contact, role: "teacher" }, "school", true), "Pedagogy lists teachers.");
  assertSchoolCheck(!matchesSupportChannel({ ...contact, role: "office" }, "school", true), "Pedagogy does not relabel office staff as pedagogical professionals.");
  assertSchoolCheck(matchesSupportChannel({ ...contact, role: "office" }, "school"), "The separate general school channel preserves office access.");
  return "Verificações locais de nome da escola e separação dos canais concluídas.";
}
