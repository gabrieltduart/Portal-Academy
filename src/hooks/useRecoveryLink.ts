import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";

export function useRecoveryLink() {
  const { acceptRecovery } = useAuth();
  const { search, hash } = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(search);
  const hasLink = params.has("code") || params.has("token_hash") || params.has("error") || params.has("error_code") || !!hash;
  const [error, setError] = useState<string>();
  const [checking, setChecking] = useState(hasLink);
  useEffect(() => {
    if (!hasLink) return;
    let active = true;
    setChecking(true); setError(undefined);
    const action = hash ? Promise.reject(new Error("Não foi possível validar este link. Solicite outro e-mail ou use o código de recuperação.")) : acceptRecovery(search);
    action.catch((failure: unknown) => {
      if (!active) return;
      const message = failure instanceof Error ? failure.message : "Não foi possível validar o link. Solicite outro e-mail.";
      setError(message); toast.error(message);
    }).finally(() => {
      if (active) { setChecking(false); navigate("/recuperar-senha", { replace: true }); }
    });
    return () => { active = false; };
  }, [search, hash, hasLink, acceptRecovery, navigate]);
  return { checking, error, clearError: () => setError(undefined) };
}
