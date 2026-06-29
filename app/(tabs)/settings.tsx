import { Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Screen } from "@/components/ui/Screen";
import { useAppStore } from "@/store/useAppStore";

export default function SettingsScreen() {
  const colorScheme = useAppStore((s) => s.colorScheme);
  const toggleColorScheme = useAppStore((s) => s.toggleColorScheme);

  return (
    <Screen>
      <View className="flex-1 gap-6 pt-6">
        <Text className="text-2xl font-bold text-white">Ayarlar</Text>

        <View className="rounded-2xl border border-border bg-surface p-4">
          <Text className="mb-1 text-sm text-muted">Tema</Text>
          <Text className="mb-4 text-lg font-semibold text-white">
            {colorScheme === "dark" ? "Koyu" : "Açık"}
          </Text>
          <Button
            label="Temayı değiştir"
            variant="secondary"
            onPress={toggleColorScheme}
          />
        </View>
      </View>
    </Screen>
  );
}
