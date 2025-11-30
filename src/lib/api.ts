// src/lib/api.ts
import axios from "axios";
import { AUTH_API } from "./constants";
import { tokenManager } from "./tokenManager";

const api = axios.create({
  baseURL: AUTH_API,
  withCredentials: true, // important for refresh cookie
});

// Attach access token from tokenManager
api.interceptors.request.use((config) => {
  const token = tokenManager.get();
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Optionally handle 401 globally (could refresh, but refresh call is explicit in authService)
export default api;
