import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { CircleAlert, LockKeyhole } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import AuthInput from "@/components/forms/AuthInput";
import { newPasswordSchema, type NewPasswordValues } from "@/lib/validations";

export default function NewPasswordForm() {
  const { resetPassword } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string>();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<NewPasswordValues>({ resolver: zodResolver(newPasswordSchema), defaultValues: { password: "", confirmPassword: "" } });
  const submit = handleSubmit(({ password }) => {
    setError(undefined);
    return resetPassword(password).then(() => { toast.success("Senha atualizada. Entre com seu e-mail e a nova senha."); navigate("/login", { replace: true }); }).catch((failure: unknown) => {
      const message = failure instanceof Error ? failure.message : "Não foi possível salvar a senha. Tente novamente.";
      setError(message); toast.error(message);
    });
  });
  return <form onSubmit={submit} className="space-y-4" noValidate>
    <AuthInput id="new-password" label="Nova senha" type="password" autoComplete="new-password" placeholder="Pelo menos 6 caracteres" {...register("password")} disabled={isSubmitting} error={errors.password?.message} />
    <AuthInput id="confirm-password" label="Confirme a nova senha" type="password" autoComplete="new-password" {...register("confirmPassword")} disabled={isSubmitting} error={errors.confirmPassword?.message} />
    {error && <p role="alert" className="flex items-start gap-2 text-base leading-relaxed"><CircleAlert size={20} className="mt-1 shrink-0" aria-hidden="true" />{error}</p>}
    <button type="submit" disabled={isSubmitting} className="sofia-primary min-h-12 w-full"><LockKeyhole size={18} aria-hidden="true" />{isSubmitting ? "Salvando…" : "Salvar nova senha"}</button>
  </form>;
}
