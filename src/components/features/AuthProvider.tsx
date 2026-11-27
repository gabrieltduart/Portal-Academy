import { useCallback, type ReactNode } from "react";
import { toast } from "sonner";
import { AuthContext } from "@/lib/authContext";
import { useAuthSession } from "@/hooks/useAuthSession";
import { mapSupabaseUser, signInWithPassword, sendRegistrationOtp, completeRegistration, signOutAccount } from "@/lib/authService";
import { requestPasswordRecovery, verifyRecoveryCode, acceptRecoveryLink, updateRecoveredPassword } from "@/lib/passwordRecovery";
import { setAuthFlow } from "@/lib/authFlow";

interface Props { children: ReactNode }
export default function AuthProvider({ children }: Props) {
  const { user, loading, recovering, setUser, markRecovery, queryClient } = useAuthSession();
  const signIn = async (email: string, password: string) => {
    const account = await signInWithPassword(email, password);
    markRecovery(false); queryClient.clear(); setUser(mapSupabaseUser(account));
  };
  const register = async (email: string, token: string, password: string) => {
    setAuthFlow("registration");
    return completeRegistration(email.trim(), token, password).then(account => {
      markRecovery(false); queryClient.clear(); setUser(mapSupabaseUser(account));
    }).catch(async (error: unknown) => {
      await signOutAccount().then(() => setAuthFlow(null)).catch(() => toast.error("O cadastro não foi concluído. Tente entrar com sua senha ou solicite outro código."));
      setUser(null);
      throw error;
    });
  };
  const verifyRecovery = async (email: string, token: string) => {
    markRecovery(true); setUser(null); queryClient.clear();
    const account = await verifyRecoveryCode(email, token);
    queryClient.clear(); setUser(mapSupabaseUser(account));
  };
  const acceptRecovery = useCallback(async (search: string) => {
    markRecovery(true); setUser(null); queryClient.clear();
    const account = await acceptRecoveryLink(search);
    queryClient.clear(); setUser(mapSupabaseUser(account));
  }, [markRecovery, queryClient, setUser]);
  const logout = async () => {
    await signOutAccount();
    markRecovery(false); queryClient.clear(); setUser(null);
  };
  const resetPassword = async (password: string) => {
    await updateRecoveredPassword(password);
    await logout();
  };
  return <AuthContext.Provider value={{ user, loading, recovering, signIn, sendOtp: sendRegistrationOtp, register, logout, sendRecovery: requestPasswordRecovery, verifyRecovery, acceptRecovery, resetPassword }}>{children}</AuthContext.Provider>;
}
