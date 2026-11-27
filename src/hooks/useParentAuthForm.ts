import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";
import { parentAuthSchema, loginSchema, type ParentAuthValues } from "@/lib/validations";

export function useParentAuthForm() {
  const auth = useAuth();
  const { name } = usePlatformBrand();
  const [params] = useSearchParams();
  const [step, setStep] = useState<"login" | "signup" | "code">(() => params.get("modo") === "cadastro" ? "signup" : "login");
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string>();
  const schema = step === "code" ? parentAuthSchema.extend({ token: z.string().regex(/^\d{4}$/, "Informe o código de 4 dígitos.") }) : step === "login" ? loginSchema : parentAuthSchema;
  const form = useForm<ParentAuthValues>({ resolver: zodResolver(schema), defaultValues: { email: "", password: "", token: "" } });
  const showError = (failure: unknown) => {
    const message = failure instanceof Error ? failure.message : "Não foi possível conectar. Tente novamente.";
    setError(message); toast.error(message);
  };
  const submit = form.handleSubmit(values => {
    setError(undefined);
    const action = step === "login" ? auth.signIn(values.email, values.password) : step === "signup" ? auth.sendOtp(values.email) : auth.register(values.email, values.token!, values.password);
    return action.then(() => {
      if (step === "signup") { setStep("code"); toast.success("Código enviado. Confira a caixa de entrada e o spam."); }
      else toast.success(`Acesso autenticado ao ${name}.`);
    }).catch(showError);
  });
  const switchMode = () => { form.clearErrors(); setError(undefined); form.setValue("token", ""); setStep(step === "login" ? "signup" : "login"); };
  const resend = () => {
    setResending(true); setError(undefined);
    auth.sendOtp(form.getValues("email")).then(() => toast.success("Novo código enviado.")).catch(showError).finally(() => setResending(false));
  };
  return { form, step, submit, error, switchMode, resend, resending, busy: form.formState.isSubmitting || resending };
}
