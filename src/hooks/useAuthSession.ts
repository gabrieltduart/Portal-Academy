import { useCallback, useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/lib/api";
import { mapSupabaseUser } from "@/lib/authService";
import { getAuthFlow, setAuthFlow } from "@/lib/authFlow";
import { logout as clearLegacySession } from "@/lib/auth";
import type { User } from "@/types";

export function useAuthSession() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [recovering, setRecovering] = useState(getAuthFlow() === "recovery");
  const queryClient = useQueryClient();
  const markRecovery = useCallback((active: boolean) => { setAuthFlow(active ? "recovery" : null); setRecovering(active); }, []);
  useEffect(() => {
    let mounted = true;
    clearLegacySession();
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (!mounted) return;
      if (error) toast.error("Não foi possível recuperar sua sessão. Entre novamente.");
      setUser(!error && session?.user && getAuthFlow() !== "registration" ? mapSupabaseUser(session.user) : null);
      setRecovering(getAuthFlow() === "recovery");
      setLoading(false);
    }).catch(() => { if (mounted) { setLoading(false); toast.error("Não foi possível recuperar sua sessão. Entre novamente."); } });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      if (event === "SIGNED_OUT") {
        setUser(null); markRecovery(false); setLoading(false); queryClient.clear(); return;
      }
      if (getAuthFlow() === "registration") return;
      if (event === "PASSWORD_RECOVERY") markRecovery(true);
      if (["SIGNED_IN", "TOKEN_REFRESHED", "PASSWORD_RECOVERY", "USER_UPDATED"].includes(event) && session?.user) {
        setUser(mapSupabaseUser(session.user)); setLoading(false);
      }
    });
    return () => { mounted = false; subscription.unsubscribe(); };
  }, [queryClient, markRecovery]);
  return { user, setUser, loading, recovering, markRecovery, queryClient };
}
