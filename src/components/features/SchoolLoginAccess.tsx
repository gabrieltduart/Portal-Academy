import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CircleAlert, LockKeyhole } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";

export default function SchoolLoginAccess() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const openLogin = () => {
    if (busy) return;
    if (!user) { navigate("/login"); return; }
    setBusy(true); setError(undefined);
    void logout().then(() => navigate("/login", { replace: true })).catch((failure: unknown) => {
      const message = failure instanceof Error ? failure.message : "Não foi possível encerrar a sessão. Tente novamente.";
      setError(message); toast.error(message); setBusy(false);
    });
  };
  return <section aria-labelledby="school-login-access-title" className="space-y-3 rounded-2xl border border-border bg-card p-4 sm:p-5">
    <h3 id="school-login-access-title" className="flex items-center gap-2 font-heading text-xl font-semibold"><LockKeyhole size={22} className="text-primary" aria-hidden="true" />Login e senha</h3>
    <p className="text-base leading-relaxed text-muted-foreground">Acesse sua conta com o e-mail e a senha cadastrados. Na tela de login, você também pode criar uma conta ou recuperar sua senha.</p>
    {user && <p id="school-login-session-note" className="text-base leading-relaxed text-muted-foreground">Você já está conectado. Para abrir o formulário de login, sua sessão atual será encerrada, sem excluir seus dados.</p>}
    {error && <p role="alert" className="flex items-start gap-2 text-base leading-relaxed text-destructive"><CircleAlert size={20} className="mt-1 shrink-0" aria-hidden="true" />{error}</p>}
    <button type="button" className="school-button-secondary w-full" disabled={busy} aria-describedby={user ? "school-login-session-note" : undefined} onClick={openLogin}>{busy ? "Encerrando sessão…" : user ? "Sair e abrir tela de login" : "Abrir tela de login"}</button>
  </section>;
}
