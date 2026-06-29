import axios, { AxiosError, type AxiosInstance } from "axios";

import { env } from "@/config/env";

/**
 * Shared Axios instance. Attach auth tokens / refresh logic in the interceptors.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: env.apiUrl,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor — inject auth token here when auth is added.
apiClient.interceptors.request.use((config) => {
  // const token = useAuthStore.getState().token;
  // if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor — normalize errors for the UI / query layer.
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const message =
      (error.response?.data as { message?: string } | undefined)?.message ??
      error.message ??
      "Beklenmeyen bir hata oluştu.";
    return Promise.reject(new Error(message));
  },
);
