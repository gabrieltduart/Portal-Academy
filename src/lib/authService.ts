import type { User as SupabaseUser } from "@supabase/supabase-js";
import { supabase } from "@/lib/api";
import type { User } from "@/types";
import { authErrorMessage } from "@/lib/authErrors";

export function mapSupabaseUser(user: SupabaseUser): User {
  return { id: user.id, email: user.email || "", name: user.user_metadata?.username || user.email?.split("@")[0] || "Responsável", role: "parent" };
}
export async function signInWithPassword(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  if (error) throw new Error(authErrorMessage(error, "Não foi possível entrar. Confira e-mail e senha, recupere sua senha ou crie uma conta se ainda não tiver cadastro."));
  if (!data.user || !data.session) throw new Error("O acesso não foi concluído. Tente entrar novamente.");
  return data.user;
}
export async function sendRegistrationOtp(email: string) {
  const { error } = await supabase.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: true } });
  if (error) throw new Error(authErrorMessage(error, "Não foi possível enviar o código. Confira seu e-mail e tente novamente."));
}
export async function completeRegistration(email: string, token: string, password: string) {
  const { error } = await supabase.auth.verifyOtp({ email, token, type: "email" });
  if (error) throw new Error(authErrorMessage(error, "Código inválido ou expirado. Confira os 4 dígitos ou solicite outro código."));
  const { data, error: updateError } = await supabase.auth.updateUser({ password, data: { username: email.split("@")[0] } });
  if (updateError) throw new Error(authErrorMessage(updateError, "Não foi possível definir a senha. Solicite outro código para concluir o cadastro."));
  if (!data.user) throw new Error("Não foi possível concluir o cadastro. Solicite outro código.");
  return data.user;
}
export async function signOutAccount() {
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) throw new Error("Não foi possível sair da conta. Tente novamente.");
}
