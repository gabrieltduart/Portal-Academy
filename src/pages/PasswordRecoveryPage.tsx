import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CircleAlert } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";
import { useRecoveryLink } from "@/hooks/useRecoveryLink";
import AccountAccessLayout from "@/components/layout/AccountAccessLayout";
import RecoveryRequestForm from "@/components/forms/RecoveryRequestForm";
import RecoveryCodeForm from "@/components/forms/RecoveryCodeForm";
import NewPasswordForm from "@/components/forms/NewPasswordForm";

export default function PasswordRecoveryPage() {
  const { user, loading, recovering, logout } = useAuth();
  const { name } = usePlatformBrand();
  const link = useRecoveryLink();
  const [email, setEmail] = useState("");
  const [leaving, setLeaving] = useState(false);
  const verified = !!user && recovering && !link.error;
  const waiting = loading || link.checking;
  const cancelRecovery = () => {
    setLeaving(true);
    logout().catch((failure: unknown) => toast.error(failure instanceof Error ? failure.message : "Não foi possível sair. Tente novamente.")).finally(() => setLeaving(false));
  };
  return <AccountAccessLayout>
    <div className="space-y-4">
      <h1 className="font-heading text-2xl font-semibold">{verified ? "Defina sua nova senha" : "Recupere seu acesso"}</h1>
      <p className="text-base leading-relaxed">{verified ? `Sua confirmação foi validada. Escolha uma nova senha com pelo menos 6 caracteres. Depois, entre novamente no ${name}.` : "Receba a recuperação no e-mail do seu cadastro e volte a acompanhar a vida escolar."}</p>
      {link.error && <p role="alert" className="flex items-start gap-2 rounded-xl border border-border bg-accent p-4 text-base leading-relaxed"><CircleAlert size={20} className="mt-1 shrink-0" aria-hidden="true" />{link.error}</p>}
      {waiting ? <p role="status" className="rounded-xl bg-accent p-4 text-base">Validando seu acesso…</p> : verified ? <NewPasswordForm /> : email ? <RecoveryCodeForm email={email} onChangeEmail={() => setEmail("")} /> : <RecoveryRequestForm onSent={value => { link.clearError(); setEmail(value); }} />}
      {!waiting && (recovering && user ? <button type="button" disabled={leaving} onClick={cancelRecovery} className="sofia-secondary w-full">{leaving ? "Saindo…" : "Cancelar recuperação e sair"}</button> : <Link to="/login" className="sofia-secondary w-full"><ArrowLeft size={18} aria-hidden="true" />Voltar para entrar</Link>)}
    </div>
  </AccountAccessLayout>;
}
