import type { ReactNode } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ScreenProps {
  children: ReactNode;
  /** Disable horizontal padding for full-bleed layouts. */
  padded?: boolean;
}

/**
 * Base screen wrapper: safe-area aware container with the app background.
 */
export function Screen({ children, padded = true }: ScreenProps) {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <View className={`flex-1 ${padded ? "px-5" : ""}`}>{children}</View>
    </SafeAreaView>
  );
}
