import "../global.css";

import { QueryClientProvider } from "@tanstack/react-query";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { queryClient } from "@/api/queryClient";
import { useAppStore } from "@/store/useAppStore";
import { colors } from "@/theme/colors";

/**
 * Redirects between onboarding, auth, and the main app based on app state.
 * - Not onboarded   -> /onboarding
 * - Onboarded, out  -> /login
 * - Onboarded, in   -> /(tabs)
 */
function useAuthGate() {
  const segments = useSegments();
  const router = useRouter();
  const hasOnboarded = useAppStore((s) => s.hasOnboarded);
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);

  useEffect(() => {
    const inOnboarding = segments[0] === "onboarding";
    const inAuthGroup = segments[0] === "(auth)";

    if (!hasOnboarded && !inOnboarding) {
      router.replace("/onboarding");
    } else if (hasOnboarded && !isAuthenticated && !inAuthGroup) {
      router.replace("/login");
    } else if (hasOnboarded && isAuthenticated && (inAuthGroup || inOnboarding)) {
      router.replace("/");
    }
  }, [hasOnboarded, isAuthenticated, segments, router]);
}

export default function RootLayout() {
  useAuthGate();

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Screen name="onboarding" options={{ headerShown: false }} />
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" options={{ title: "Bulunamadı" }} />
        </Stack>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
