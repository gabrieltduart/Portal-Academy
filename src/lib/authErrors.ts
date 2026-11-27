interface AuthFailure { code?: string; status?: number; message?: string }
export function authErrorMessage(error: unknown, fallback: string): string {
  const failure = error && typeof error === "object" ? error as AuthFailure : {};
  console.error("[auth] Falha na operação", { code: failure.code, status: failure.status });
  if (failure.status === 429 || failure.code?.includes("rate_limit")) return "Muitas tentativas em pouco tempo. Aguarde alguns minutos antes de tentar novamente.";
  if (failure.code === "invalid_credentials") return "E-mail ou senha incorretos. Use ‘Esqueci minha senha’ ou ‘Criar conta’ se ainda não tiver cadastro.";
  if (failure.code === "email_not_confirmed") return "Seu e-mail ainda não foi verificado. Conclua o cadastro com o código recebido por e-mail.";
  if (failure.code === "user_already_exists" || failure.code === "email_exists") return "Esse e-mail já possui uma conta. Entre com sua senha ou use ‘Esqueci minha senha’.";
  if (failure.code === "weak_password") return "Escolha uma senha com pelo menos 6 caracteres e tente novamente.";
  if (failure.code === "email_address_invalid") return "Confira o endereço de e-mail e tente novamente.";
  if (failure.code === "signup_disabled") return "Novos cadastros estão desativados. Solicite à escola a liberação do seu acesso.";
  if (failure.code === "otp_expired") return "O código ou link expirou ou já foi usado. Solicite uma nova recuperação.";
  if (failure.code === "same_password") return "Escolha uma senha diferente da senha atual.";
  if (failure.code?.includes("pkce") || failure.code?.includes("flow_state")) return "Abra o link no mesmo navegador em que fez o pedido, ou confirme com o código recebido por e-mail.";
  if (failure.status === 0 || failure.message?.includes("fetch") || error instanceof TypeError) return "Não foi possível conectar. Verifique sua internet e tente novamente.";
  return fallback;
}
