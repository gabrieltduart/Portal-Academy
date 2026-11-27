import { supabase } from "@/lib/api";
import { appearanceSchema, appearanceFormSchema } from "@/lib/appearanceSchemas";
import { PORTAL_LOGO_BUCKET } from "@/constants/portalAppearance";
import { validateSchoolLogo } from "@/lib/validateSchoolLogo";
import type { PortalAppearance, SaveAppearanceInput } from "@/types/portalAppearance";

export function getLogoPublicUrl(path: string | null): string | null {
  return path ? supabase.storage.from(PORTAL_LOGO_BUCKET).getPublicUrl(path).data.publicUrl : null;
}
export async function getPortalAppearance(): Promise<PortalAppearance> {
  const { data, error } = await supabase.from("portal_appearance_settings").select("logo_path,opacity_percent,size_percent,revision").eq("id", "main").single();
  if (error) throw new Error("Não foi possível carregar a personalização do fundo. Tente novamente.");
  return appearanceSchema.parse(data);
}
export async function savePortalAppearance(input: SaveAppearanceInput): Promise<PortalAppearance> {
  const values = appearanceFormSchema.parse(input.values);
  let path = values.removeLogo ? null : input.logoPath;
  if ((input.file || path) && !values.removeLogo && !values.publicConsent) throw new Error("Confirme a autorização para publicar a logo.");
  if (input.file && !values.removeLogo) {
    await validateSchoolLogo(input.file);
    const extension = input.file.type === "image/jpeg" ? "jpg" : input.file.type === "image/webp" ? "webp" : "png";
    path = `${input.userId}/${crypto.randomUUID()}.${extension}`;
    const { error } = await supabase.storage.from(PORTAL_LOGO_BUCKET).upload(path, input.file, { contentType: input.file.type, cacheControl: "31536000", upsert: false });
    if (error) throw new Error("Não foi possível enviar a logo. Confira sua autorização e tente novamente.");
  }
  const { data, error } = await supabase.rpc("save_portal_appearance", { p_logo_path: path, p_opacity_percent: values.opacity, p_size_percent: values.size, p_expected_revision: input.revision, p_public_consent: values.publicConsent });
  if (error) throw new Error(error.message);
  console.log("Public login appearance saved", { revision: input.revision + 1, hasLogo: !!path });
  return appearanceSchema.parse(data);
}
