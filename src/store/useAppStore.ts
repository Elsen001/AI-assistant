import { create } from "zustand";

type ColorScheme = "light" | "dark";

interface User {
  name: string;
  email: string;
}

interface AppState {
  /** App-wide UI theme preference. */
  colorScheme: ColorScheme;
  /** Whether the user has completed onboarding. */
  hasOnboarded: boolean;
  /** Whether the user is signed in. */
  isAuthenticated: boolean;
  /** The signed-in user, if any. */
  user: User | null;
  setColorScheme: (scheme: ColorScheme) => void;
  toggleColorScheme: () => void;
  setHasOnboarded: (value: boolean) => void;
  signIn: (input: { email: string; name?: string }) => void;
  signUp: (input: { name: string; email: string }) => void;
  signOut: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  colorScheme: "dark",
  hasOnboarded: false,
  isAuthenticated: false,
  user: null,
  setColorScheme: (colorScheme) => set({ colorScheme }),
  toggleColorScheme: () =>
    set((state) => ({
      colorScheme: state.colorScheme === "dark" ? "light" : "dark",
    })),
  setHasOnboarded: (hasOnboarded) => set({ hasOnboarded }),
  signIn: ({ email, name }) =>
    set({
      isAuthenticated: true,
      user: { email, name: name ?? email.split("@")[0] },
    }),
  signUp: ({ name, email }) =>
    set({ isAuthenticated: true, user: { name, email } }),
  signOut: () => set({ isAuthenticated: false, user: null }),
}));
