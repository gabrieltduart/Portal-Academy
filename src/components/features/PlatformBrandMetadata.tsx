import { useEffect } from "react";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";

export default function PlatformBrandMetadata() {
  const { name } = usePlatformBrand();
  useEffect(() => {
    document.title = `${name} — Gestão escolar, mais humana`;
    const metadata: Record<string, string> = {
      'meta[name="description"]': `Conecte direção, professores e famílias com ${name}: notas, frequência, tarefas, comunicados e financeiro básico em uma plataforma escolar organizada.`,
      'meta[property="og:site_name"]': name,
      'meta[property="og:title"]': `${name} — Menos burocracia. Mais tempo para educar.`,
      'meta[name="twitter:title"]': `${name} — Gestão escolar`,
    };
    Object.entries(metadata).forEach(([selector, content]) => document.querySelector(selector)?.setAttribute("content", content));
  }, [name]);
  return null;
}
