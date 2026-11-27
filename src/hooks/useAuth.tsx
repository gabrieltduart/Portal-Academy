import { useContext } from "react";
import { AuthContext } from "@/lib/authContext";
export { default as AuthProvider } from "@/components/features/AuthProvider";

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth requer AuthProvider.");
  return context;
}
