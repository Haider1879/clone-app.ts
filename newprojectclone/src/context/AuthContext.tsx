import { useState, type ReactNode } from "react";
import {
  getSession,
  login as loginUser,
  logout as logoutUser,
  signup as signupUser,
} from "../api/authApi";
import type { LoginPayload, SignupPayload } from "../types/auth";
import { AuthContext } from "./auth-context";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState(getSession);
  const loading = false;

  async function login(payload: LoginPayload) {
    setUser(await loginUser(payload));
  }

  async function signup(payload: SignupPayload) {
    setUser(await signupUser(payload));
  }

  function logout() {
    logoutUser();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
