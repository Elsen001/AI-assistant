import { Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Screen } from "@/components/ui/Screen";
import { useAppStore } from "@/store/useAppStore";

export default function HomeScreen() {
  const colorScheme = useAppStore((s) => s.colorScheme);

  return (
    <Screen>
      <View className="flex-1 justify-center gap-6">
        <View className="gap-2">
          <Text className="text-3xl font-bold text-white">AI Assistant</Text>
          <Text className="text-base text-muted">
            Altyapı hazır. Expo Router, Zustand, TanStack Query ve NativeWind
            kurulu.
          </Text>
        </View>

        <View className="rounded-2xl border border-border bg-surface p-4">
          <Text className="text-sm text-muted">Aktif tema</Text>
          <Text className="text-lg font-semibold text-white">{colorScheme}</Text>
        </View>

        <Button label="Başla" onPress={() => {}} />
      </View>
    </Screen>
  );
}
