import { appearanceFormSchema, appearanceSchema, appearanceDefaults } from "@/lib/appearanceSchemas";
import { validateLogoFile } from "@/lib/validateSchoolLogo";
import { DEFAULT_PORTAL_APPEARANCE, MAX_LOGO_BYTES } from "@/constants/portalAppearance";

function assertCheck(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}
// Invoke runPortalAppearanceChecks in a browser/module test harness; no backend writes.
export function runPortalAppearanceChecks(): string {
  const defaults = appearanceDefaults(DEFAULT_PORTAL_APPEARANCE);
  assertCheck(appearanceFormSchema.safeParse(defaults).success, "Default appearance values must be accepted.");
  assertCheck(!defaults.publicConsent, "Public-logo consent must never be preselected.");
  assertCheck(appearanceSchema.safeParse(DEFAULT_PORTAL_APPEARANCE).success, "The original background must be accepted.");
  assertCheck(appearanceSchema.safeParse({ ...DEFAULT_PORTAL_APPEARANCE, logo_path: "11111111-1111-1111-1111-111111111111/22222222-2222-2222-2222-222222222222.png" }).success, "Valid storage paths must be accepted.");
  assertCheck(!appearanceSchema.safeParse({ ...DEFAULT_PORTAL_APPEARANCE, logo_path: "https://external.example/logo.png" }).success, "External image URLs must not be stored.");
  assertCheck(!appearanceSchema.safeParse({ ...DEFAULT_PORTAL_APPEARANCE, logo_path: "../logo.svg" }).success, "Unsafe image paths must be rejected.");
  assertCheck(!appearanceFormSchema.safeParse({ ...defaults, opacity: 19 }).success, "Excessive background opacity must be rejected.");
  assertCheck(!appearanceFormSchema.safeParse({ ...defaults, opacity: 3 }).success, "Out-of-range transparency must be rejected.");
  assertCheck(!appearanceFormSchema.safeParse({ ...defaults, size: 86 }).success, "Oversized backgrounds must be rejected.");
  assertCheck(!appearanceFormSchema.safeParse({ ...defaults, size: 29 }).success, "Out-of-range logo sizes must be rejected.");
  assertCheck(!appearanceFormSchema.safeParse({ ...defaults, opacity: 8.5 }).success, "Slider settings must be integers.");
  assertCheck(validateLogoFile({ type: "image/png", size: MAX_LOGO_BYTES }) === null, "PNG images at the size limit must be accepted.");
  assertCheck(validateLogoFile({ type: "image/jpeg", size: 1024 }) === null, "JPEG images must be accepted.");
  assertCheck(validateLogoFile({ type: "image/webp", size: 1024 }) === null, "WebP images must be accepted.");
  assertCheck(validateLogoFile({ type: "image/svg+xml", size: 1024 }) !== null, "SVG images must be rejected.");
  assertCheck(validateLogoFile({ type: "image/png", size: MAX_LOGO_BYTES + 1 }) !== null, "Files above 2 MB must be rejected.");
  assertCheck(validateLogoFile({ type: "image/png", size: 0 }) !== null, "Empty files must be rejected.");
  return "Verificações de validação da personalização concluídas.";
}
