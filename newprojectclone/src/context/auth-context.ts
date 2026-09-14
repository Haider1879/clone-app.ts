import { createContext } from "react";
import type { AppUser, LoginPayload, SignupPayload } from "../types/auth";

export interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  signup: (payload: SignupPayload) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);