// src/services/authService.ts
// import api from "@/lib/api";
// import { tokenManager } from "@/lib/tokenManager";
// import type { User, RegisterPayload, LoginPayload } from "@/types";

import api from "../lib/api";
import { tokenManager } from "../lib/tokenManager";
import { LoginPayload, RegisterPayload, User } from "../types";

export async function register(payload: RegisterPayload) {
  const res = await api.post("/register/", payload);
  console.log("res => ",res);
  console.log("res.data => ",res.data);
  return res.data;
}

export async function login(payload: LoginPayload) {
  // returns { access, user } and sets refresh cookie from server
  const res = await api.post("/login/", payload);
  const { access, user } = res.data;
  console.log("res.data => ",res.data);
  console.log("access => ",access);
  console.log("user => ",user);
  tokenManager.set(access);
  return { access, user };
}

export async function refreshAccessToken(): Promise<{ access: string } | null> {
  try {
    const res = await api.post("/token/refresh/");
    const { access } = res.data;
    tokenManager.set(access);
    return { access };
  } catch (err) {
    tokenManager.clear();
    return null;
  }
}

export async function logout() {
  try {
    await api.post("/logout/");
  } finally {
    tokenManager.clear();
  }
}

export async function me(): Promise<User | null> {
  try {
    const res = await api.get("/me/");
    return res.data as User;
  } catch {
    return null;
  }
}
