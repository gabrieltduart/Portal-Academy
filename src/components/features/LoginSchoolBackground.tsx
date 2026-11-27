import { useEffect, useState } from "react";
import { toast } from "sonner";
import { usePortalAppearance } from "@/hooks/usePortalAppearance";

export default function LoginSchoolBackground() {
  const { settings, logoUrl, error } = usePortalAppearance();
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  useEffect(() => { if (error) toast.error("O fundo personalizado está indisponível. O login continua funcionando."); }, [error]);
  if (!logoUrl || logoUrl === failedUrl) return null;
  return <img src={logoUrl} alt="" aria-hidden="true" draggable={false} decoding="async" onError={() => setFailedUrl(logoUrl)} className="academy-school-background" style={{ opacity: settings.opacity_percent / 100, width: `${settings.size_percent}%` }} />;
}
