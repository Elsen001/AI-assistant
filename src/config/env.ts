import Constants from "expo-constants";

/**
 * Centralized environment configuration.
 * Prefer EXPO_PUBLIC_* env vars; fall back to app.json `extra` values.
 */
export const env = {
  apiUrl:
    process.env.EXPO_PUBLIC_API_URL ??
    (Constants.expoConfig?.extra?.apiUrl as string | undefined) ??
    "https://api.example.com",
} as const;
