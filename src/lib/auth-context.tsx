import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getCurrentUser, logoutUser } from "../server/auth.functions";

export type AuthUser = { id: number; name: string; email: string; role: string } | null;

interface AuthContextValue {
  user: AuthUser;
  ready: boolean;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser>(null);
  const [ready, setReady] = useState(false);

  const refresh = async () => {
    const u = await getCurrentUser();
    setUser(u as AuthUser);
  };

  useEffect(() => {
    refresh().finally(() => setReady(true));
  }, []);

  const logout = async () => {
    await logoutUser();
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, ready, refresh, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
