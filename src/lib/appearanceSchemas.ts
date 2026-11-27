import { z } from "zod";
import type { AppearanceFormValues, PortalAppearance } from "@/types/portalAppearance";

export const appearanceSchema = z.object({
  logo_path: z.string().regex(/^[0-9a-f-]{36}\/[0-9a-f-]{36}\.(png|jpg|webp)$/).nullable(),
  opacity_percent: z.number().int().min(4).max(18),
  size_percent: z.number().int().min(30).max(85),
  revision: z.number().int().nonnegative(),
});
export const appearanceFormSchema = z.object({
  opacity: z.number().int().min(4, "Use no mínimo 4%.").max(18, "Use no máximo 18%."),
  size: z.number().int().min(30, "Use no mínimo 30%.").max(85, "Use no máximo 85%."),
  publicConsent: z.boolean(),
  removeLogo: z.boolean(),
});
export function appearanceDefaults(settings: PortalAppearance): AppearanceFormValues {
  return { opacity: settings.opacity_percent, size: settings.size_percent, publicConsent: false, removeLogo: false };
}
