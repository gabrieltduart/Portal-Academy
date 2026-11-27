import { createContext } from "react";
import type { User } from "@/types";

export interface AuthState {
  user: User | null; loading: boolean; recovering: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  sendOtp: (email: string) => Promise<void>;
  register: (email: string, token: string, password: string) => Promise<void>;
  sendRecovery: (email: string) => Promise<void>;
  verifyRecovery: (email: string, token: string) => Promise<void>;
  acceptRecovery: (search: string) => Promise<void>;
  resetPassword: (password: string) => Promise<void>;
  logout: () => Promise<void>;
}
export const AuthContext = createContext<AuthState | null>(null);
