// src/types/index.ts
export type Role = "USER" | "ADMIN" | "SUPER_ADMIN";

export interface User {
  id: string | number;
  email: string;
  full_name?: string;
  username?: string;
  // phone?: string;
  role?: Role;
  is_verified?: boolean;
}

export interface RegisterPayload {
  email: string;
  password: string;
  confirm_password: string;
  full_name?: string;
  username?: string;
  // phone?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}
