import { z } from "zod";
import { supabase } from "@/lib/api";

export const platformNameSchema = z.object({ name: z.string().refine(value => !/[\u0000-\u001f\u007f-\u009f]/.test(value), "Use um nome sem quebras de linha ou caracteres de controle.").transform(value => value.trim().replace(/\s+/g, " ")).pipe(z.string().min(2, "Informe pelo menos 2 caracteres.").max(60, "Use no máximo 60 caracteres.")) });
export interface PlatformNameValues { name: string }
export async function getPlatformName(): Promise<string> {
  const { data, error } = await supabase.from("portal_brand_settings").select("name").eq("id", "main").single();
  if (error) throw new Error("Não foi possível carregar o nome da plataforma. Tente novamente.");
  return platformNameSchema.parse(data).name;
}
export async function canManagePlatformBrand(): Promise<boolean> {
  const { data, error } = await supabase.rpc("can_manage_portal_brand");
  if (error) throw new Error("Não foi possível verificar sua autorização. Tente novamente.");
  return data === true;
}
export async function savePlatformName(name: string): Promise<string> {
  const validated = platformNameSchema.parse({ name });
  const { data, error } = await supabase.rpc("save_portal_brand", { p_name: validated.name });
  if (error) throw new Error(error.message);
  console.log("Platform branding saved successfully");
  return platformNameSchema.parse({ name: data }).name;
}
