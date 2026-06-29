import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function NotFoundScreen() {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-background px-5">
      <Text className="text-xl font-semibold text-white">
        Bu sayfa bulunamadı.
      </Text>
      <Link href="/" className="text-primary">
        Ana sayfaya dön
      </Link>
    </View>
  );
}
