import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { useCooldown } from "@/hooks/useCooldown";
import AuthInput from "@/components/forms/AuthInput";
import { recoveryCodeSchema, type RecoveryCodeValues } from "@/lib/validations";

interface Props { email: string; onChangeEmail: () => void }
export default function RecoveryCodeForm({ email, onChangeEmail }: Props) {
  const { verifyRecovery, sendRecovery } = useAuth();
  const [error, setError] = useState<string>();
  const [resending, setResending] = useState(false);
  const cooldown = useCooldown();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RecoveryCodeValues>({ resolver: zodResolver(recoveryCodeSchema), defaultValues: { email, token: "" } });
  const showError = (failure: unknown) => { const message = failure instanceof Error ? failure.message : "Não foi possível conectar. Tente novamente."; setError(message); toast.error(message); };
  const submit = handleSubmit(values => { setError(undefined); return verifyRecovery(values.email, values.token).then(() => toast.success("E-mail confirmado. Defina sua nova senha.")).catch(showError); });
  const resend = () => {
    setResending(true); setError(undefined);
    sendRecovery(email).then(() => { cooldown.restart(); toast.success("Se houver uma conta, um novo e-mail será enviado."); }).catch(showError).finally(() => setResending(false));
  };
  const busy = isSubmitting || resending;
  return <div className="space-y-4">
    <p role="status" className="rounded-xl border border-border bg-secondary p-4 text-base leading-relaxed">Se houver uma conta para <strong>{email}</strong>, enviaremos um e-mail. Abra o link no mesmo navegador ou digite o código de recuperação abaixo, se ele estiver no e-mail. Confira também o spam.</p>
    <form onSubmit={submit} className="space-y-4" noValidate>
      <input type="hidden" {...register("email")} />
      <AuthInput id="recovery-token" label="Código de recuperação" inputMode="numeric" autoComplete="one-time-code" maxLength={4} placeholder="4 dígitos" {...register("token")} disabled={busy} error={errors.token?.message} />
      {error && <p role="alert" className="flex items-start gap-2 text-base leading-relaxed"><CircleAlert size={20} className="mt-1 shrink-0" aria-hidden="true" />{error}</p>}
      <button type="submit" disabled={busy} className="sofia-primary min-h-12 w-full"><ShieldCheck size={18} aria-hidden="true" />{isSubmitting ? "Verificando…" : "Confirmar código"}</button>
    </form>
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={resend} disabled={busy || cooldown.seconds > 0} className="sofia-secondary">{resending ? "Enviando…" : cooldown.seconds > 0 ? `Reenviar em ${cooldown.seconds}s` : "Reenviar e-mail"}</button>
      <button type="button" onClick={onChangeEmail} disabled={busy} className="sofia-secondary">Corrigir e-mail</button>
    </div>
    <p className="text-base leading-relaxed">O código é exclusivo da recuperação e expira em uma hora. Se você ainda não tem cadastro, volte para entrar e escolha “Criar conta”.</p>
  </div>;
}
