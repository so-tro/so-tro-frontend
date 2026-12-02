"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { api, refreshSession, setAccessToken, type AuthResponse, type User } from "./api";

type AuthState = {
  /** undefined: đang kiểm tra phiên. null: chưa đăng nhập. */
  user: User | null | undefined;
  login: (login: string, password: string) => Promise<void>;
  loginWithGoogle: (idToken: string, acceptTerms: boolean) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(undefined);

  // Khôi phục phiên từ refresh token trong cookie khi tải trang.
  useEffect(() => {
    refreshSession()
      .then((session) => setUser(session.user))
      .catch(() => setUser(null));
  }, []);

  const start = useCallback((session: AuthResponse) => {
    setAccessToken(session.accessToken);
    setUser(session.user);
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      user,
      login: async (login, password) =>
        start(await api<AuthResponse>("/auth/login", { body: { login, password } })),
      loginWithGoogle: async (idToken, acceptTerms) =>
        start(await api<AuthResponse>("/auth/google", { body: { idToken, acceptTerms } })),
      logout: async () => {
        await api("/auth/logout", { method: "POST" }).catch(() => {});
        setAccessToken(null);
        setUser(null);
      },
    }),
    [user, start],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth phải nằm trong AuthProvider");
  return context;
}
