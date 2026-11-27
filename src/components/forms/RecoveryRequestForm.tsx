import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, Mail } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import AuthInput from "@/components/forms/AuthInput";
import { recoveryEmailSchema, type RecoveryEmailValues } from "@/lib/validations";

interface Props { onSent: (email: string) => void }
export default function RecoveryRequestForm({ onSent }: Props) {
  const { sendRecovery } = useAuth();
  const [error, setError] = useState<string>();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RecoveryEmailValues>({ resolver: zodResolver(recoveryEmailSchema), defaultValues: { email: "" } });
  const submit = handleSubmit(({ email }) => {
    setError(undefined);
    return sendRecovery(email).then(() => { toast.success("Se houver uma conta com esse e-mail, você receberá a recuperação."); onSent(email); }).catch((failure: unknown) => {
      const message = failure instanceof Error ? failure.message : "Não foi possível conectar. Tente novamente.";
      setError(message); toast.error(message);
    });
  });
  return <form onSubmit={submit} className="space-y-4" noValidate>
    <AuthInput id="recovery-email" label="E-mail cadastrado" type="email" autoComplete="email" placeholder="seu@email.com" {...register("email")} disabled={isSubmitting} error={errors.email?.message} />
    {error && <p role="alert" className="flex items-start gap-2 text-base leading-relaxed"><CircleAlert size={20} className="mt-1 shrink-0" aria-hidden="true" />{error}</p>}
    <button type="submit" disabled={isSubmitting} className="sofia-primary min-h-12 w-full"><Mail size={18} aria-hidden="true" />{isSubmitting ? "Enviando…" : "Enviar recuperação por e-mail"}</button>
  </form>;
}
