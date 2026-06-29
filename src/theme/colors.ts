/**
 * Design tokens shared between NativeWind (tailwind.config.js) and
 * imperative styling (StatusBar, navigation theming, etc.).
 */
export const colors = {
  background: "#0B1120",
  surface: "#111827",
  primary: "#6366F1",
  primaryForeground: "#FFFFFF",
  muted: "#9CA3AF",
  border: "#1F2937",
  text: "#F9FAFB",
} as const;

export type AppColors = typeof colors;
