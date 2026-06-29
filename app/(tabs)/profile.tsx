import { Pressable, ScrollView, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Screen } from "@/components/ui/Screen";
import { useAppStore } from "@/store/useAppStore";

const sections = [
  { key: "personal", icon: "👤", label: "Personal Information" },
  { key: "subscription", icon: "💳", label: "Subscription" },
  { key: "ai", icon: "✨", label: "AI Preferences" },
  { key: "history", icon: "💬", label: "Chat History" },
  { key: "notifications", icon: "🔔", label: "Notifications" },
  { key: "privacy", icon: "🔒", label: "Privacy & Security" },
  { key: "help", icon: "❓", label: "Help & Support" },
];

function ProfileRow({ icon, label }: { icon: string; label: string }) {
  return (
    <Pressable className="flex-row items-center gap-3 px-4 py-4 active:opacity-70">
      <Text style={{ fontSize: 18 }}>{icon}</Text>
      <Text className="flex-1 text-base text-white">{label}</Text>
      <Text className="text-lg text-muted">›</Text>
    </Pressable>
  );
}

export default function Profile() {
  const user = useAppStore((s) => s.user);
  const signOut = useAppStore((s) => s.signOut);

  const initials = (user?.name ?? "U")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{ paddingVertical: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-1">
          <Text className="text-2xl font-bold text-white">My Profile</Text>
          <Text className="text-base text-muted">
            Manage your account and personalize your AI experience.
          </Text>
        </View>

        <View className="mt-6 flex-row items-center gap-4 rounded-2xl border border-border bg-surface p-4">
          <View className="h-14 w-14 items-center justify-center rounded-full bg-primary">
            <Text className="text-lg font-bold text-white">{initials}</Text>
          </View>
          <View className="flex-1">
            <Text className="text-lg font-semibold text-white">
              {user?.name ?? "Guest"}
            </Text>
            <Text className="text-sm text-muted">
              {user?.email ?? "Not signed in"}
            </Text>
          </View>
        </View>

        <View className="mt-6 overflow-hidden rounded-2xl border border-border bg-surface">
          {sections.map((section, i) => (
            <View key={section.key}>
              {i > 0 ? <View className="ml-12 h-px bg-border" /> : null}
              <ProfileRow icon={section.icon} label={section.label} />
            </View>
          ))}
        </View>

        <View className="mt-6">
          <Button label="Log Out" variant="secondary" onPress={signOut} />
        </View>
      </ScrollView>
    </Screen>
  );
}
