import { create } from "zustand";

type ColorScheme = "light" | "dark";

interface AppState {
  /** App-wide UI theme preference. */
  colorScheme: ColorScheme;
  /** Whether the user has completed onboarding. */
  hasOnboarded: boolean;
  setColorScheme: (scheme: ColorScheme) => void;
  toggleColorScheme: () => void;
  setHasOnboarded: (value: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  colorScheme: "dark",
  hasOnboarded: false,
  setColorScheme: (colorScheme) => set({ colorScheme }),
  toggleColorScheme: () =>
    set((state) => ({
      colorScheme: state.colorScheme === "dark" ? "light" : "dark",
    })),
  setHasOnboarded: (hasOnboarded) => set({ hasOnboarded }),
}));
