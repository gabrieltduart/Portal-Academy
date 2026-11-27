import type { User as SupabaseUser } from "@supabase/supabase-js";
import { supabase } from "@/lib/api";
import { authErrorMessage } from "@/lib/authErrors";

const exchanges = new Map<string, Promise<SupabaseUser>>();
export async function requestPasswordRecovery(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/recuperar-senha` });
  if (error) throw new Error(authErrorMessage(error, "Não foi possível enviar a recuperação. Confira seu e-mail e tente novamente."));
}
export async function verifyRecoveryCode(email: string, token: string) {
  const { data, error } = await supabase.auth.verifyOtp({ email: email.trim(), token, type: "recovery" });
  if (error) throw new Error(authErrorMessage(error, "Código inválido. Confira os 4 dígitos do e-mail de recuperação ou solicite outro código."));
  if (!data.user || !data.session) throw new Error("Não foi possível validar a recuperação. Solicite um novo código.");
  return data.user;
}
async function exchangeRecovery(search: string): Promise<SupabaseUser> {
  const params = new URLSearchParams(search);
  if (params.has("error") || params.has("error_code")) throw new Error("O link de recuperação expirou ou é inválido. Solicite outro e-mail.");
  const code = params.get("code");
  const hash = params.get("token_hash");
  if (!code && (!hash || params.get("type") !== "recovery")) throw new Error("Link de recuperação inválido. Solicite outro e-mail.");
  const { data, error } = code ? await supabase.auth.exchangeCodeForSession(code) : await supabase.auth.verifyOtp({ token_hash: hash!, type: "recovery" });
  if (error) throw new Error(authErrorMessage(error, "Não foi possível validar o link. Solicite outro e-mail ou confirme com o código de recuperação."));
  if (!data.user || !data.session) throw new Error("Não foi possível abrir a sessão de recuperação. Solicite outro e-mail.");
  return data.user;
}
export function acceptRecoveryLink(search: string) {
  if (!exchanges.has(search)) exchanges.set(search, exchangeRecovery(search));
  return exchanges.get(search)!;
}
export async function updateRecoveredPassword(password: string) {
  const { data, error } = await supabase.auth.updateUser({ password });
  if (error) throw new Error(authErrorMessage(error, "Não foi possível salvar a senha. Se o link expirou, solicite uma nova recuperação."));
  if (!data.user) throw new Error("Sua sessão expirou. Solicite outra recuperação.");
}
