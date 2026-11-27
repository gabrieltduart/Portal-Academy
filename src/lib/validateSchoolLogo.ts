import { LOGO_MIME_TYPES, MAX_LOGO_BYTES } from "@/constants/portalAppearance";

export function validateLogoFile(file: Pick<File, "type" | "size">): string | null {
  if (!LOGO_MIME_TYPES.some(type => type === file.type)) return "Escolha uma imagem PNG, JPG ou WebP. Arquivos SVG não são aceitos.";
  if (file.size === 0) return "A imagem está vazia. Escolha outro arquivo.";
  if (file.size > MAX_LOGO_BYTES) return "A logo deve ter no máximo 2 MB. Reduza a imagem e tente novamente.";
  return null;
}
export async function validateSchoolLogo(file: File): Promise<void> {
  const error = validateLogoFile(file);
  if (error) throw new Error(error);
  const bitmap = await createImageBitmap(file).catch(() => { throw new Error("Não foi possível ler esta imagem. Exporte a logo como PNG, JPG ou WebP."); });
  const valid = bitmap.width > 0 && bitmap.height > 0 && bitmap.width <= 4096 && bitmap.height <= 4096;
  bitmap.close();
  if (!valid) throw new Error("Use uma logo com até 4096 pixels de largura e altura.");
}
