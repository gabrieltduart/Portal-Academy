import { Link } from "react-router-dom";
import { CircleAlert, LockKeyhole } from "lucide-react";
import AuthInput from "@/components/forms/AuthInput";
import { useParentAuthForm } from "@/hooks/useParentAuthForm";

export default function ParentAuthForm() {
  const { form, step, submit, error, switchMode, resend, resending, busy } = useParentAuthForm();
  const { register, formState: { errors, isSubmitting } } = form;
  return <section id="entrar" aria-labelledby="academy-login-title">
    <div className="academy-login-card">
      <h2 id="academy-login-title">{step === "login" ? "Login" : step === "code" ? "Confirme seu e-mail" : "Criar conta"}</h2>
      {step !== "login" && <p className="academy-login-description">{step === "code" ? "Digite o código de 4 dígitos enviado ao seu e-mail. Ele expira em uma hora." : "Informe seu e-mail e escolha uma senha. Enviaremos um código para confirmar seu cadastro."}</p>}
      <form onSubmit={submit} className="academy-login-form" noValidate aria-busy={busy}>
        <AuthInput id="auth-email" label="E-mail" type="email" autoComplete="email" placeholder="seu@email.com" className="academy-login-input" {...register("email")} readOnly={step === "code"} disabled={busy} error={errors.email?.message} />
        <AuthInput id="auth-password" label={step === "login" ? "Senha" : "Escolha sua senha"} type="password" autoComplete={step === "login" ? "current-password" : "new-password"} placeholder={step === "login" ? "Digite sua senha" : "Pelo menos 6 caracteres"} className="academy-login-input" {...register("password")} disabled={busy} error={errors.password?.message} />
        {step === "code" && <AuthInput id="auth-token" label="Código recebido por e-mail" autoComplete="one-time-code" inputMode="numeric" maxLength={4} placeholder="4 dígitos" className="academy-login-input" {...register("token")} disabled={busy} error={errors.token?.message} />}
        {error && <p role="alert" className="flex items-start gap-2 rounded-xl border border-destructive bg-card p-3 text-base leading-relaxed text-destructive"><CircleAlert size={20} className="mt-1 shrink-0" aria-hidden="true" />{error}</p>}
        <button type="submit" disabled={busy} className="school-button academy-login-submit w-full"><LockKeyhole aria-hidden="true" />{isSubmitting ? "Aguarde…" : step === "login" ? "Entrar" : step === "code" ? "Confirmar e entrar" : "Enviar código"}</button>
      </form>
    </div>
    <nav className="academy-login-links" aria-label="Opções de acesso">
      {step === "login" && <Link to="/recuperar-senha" className="academy-login-link">Esqueci minha senha</Link>}
      <button type="button" disabled={busy} onClick={switchMode} className="academy-login-link">{step === "login" ? "Criar conta" : "Voltar para o login"}</button>
      {step === "code" && <button type="button" onClick={resend} disabled={busy} className="academy-login-link">{resending ? "Enviando…" : "Reenviar código"}</button>}
    </nav>
  </section>;
}
