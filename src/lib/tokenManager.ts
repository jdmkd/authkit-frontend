// src/lib/tokenManager.ts
// in-memory access token manager (not persisted)
let accessToken: string | null = null;

export const tokenManager = {
  get() {
    return accessToken;
  },
  set(token: string | null) {
    accessToken = token;
  },
  clear() {
    accessToken = null;
  },
};
