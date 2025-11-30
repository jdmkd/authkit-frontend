// src/lib/constants.ts
export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000/api";
export const AUTH_API = `${API_BASE}/auth`;
export const ROUTES = {
  HOME: "/",
  LOGIN: "/auth/login",
  SIGNUP: "/auth/signup",
  DASHBOARD: "/dashboard",
};
