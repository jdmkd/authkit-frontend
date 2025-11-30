// src/contexts/AuthContext.tsx
"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import * as authService from "../services/authService";
import type { User, LoginPayload, RegisterPayload } from "../types";

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (payload: LoginPayload) => Promise<User>;
  register: (payload: RegisterPayload) => Promise<any>;
  logout: () => Promise<void>;
  refresh: () => Promise<boolean>;
  isAuthenticated: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      setLoading(true);
      // Try to get current user (requires access token)
      const current = await authService.me();
      if (current) {
        setUser(current);
        setLoading(false);
        return;
      }
      // If no access token, try to refresh
      const refreshed = await authService.refreshAccessToken();
      if (refreshed) {
        const current2 = await authService.me();
        setUser(current2);
      }
      setLoading(false);
    })();
  }, []);

  const login = async (payload: LoginPayload) => {
    setLoading(true);
    const { user: logged } = await authService.login(payload);
    setUser(logged);
    setLoading(false);
    return logged;
  };

  const register = async (payload: RegisterPayload) => {
    setLoading(true);
    const res = await authService.register(payload);
    setLoading(false);
    return res;
  };

  const logout = async () => {
    setLoading(true);
    await authService.logout();
    setUser(null);
    setLoading(false);
    router.push("/auth/login");
  };

  const refresh = async () => {
    const res = await authService.refreshAccessToken();
    return !!res;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        refresh,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
