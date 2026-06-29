import { Link } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Screen } from "@/components/ui/Screen";
import { useAppStore } from "@/store/useAppStore";

export default function Login() {
  const signIn = useAppStore((s) => s.signIn);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const canSubmit = email.trim().length > 0 && password.length > 0;

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            paddingVertical: 32,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="gap-6">
            <View className="gap-2">
              <Text className="text-3xl font-bold text-white">
                Welcome Back
              </Text>
              <Text className="text-base text-muted">
                Sign in to continue chatting with your AI business assistant.
              </Text>
            </View>

            <View className="gap-4">
              <Input
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />
              <Input
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <View className="gap-3">
              <Button
                label="Sign In"
                disabled={!canSubmit}
                onPress={() => signIn({ email: email.trim() })}
              />

              <View className="flex-row items-center gap-3 py-1">
                <View className="h-px flex-1 bg-border" />
                <Text className="text-xs text-muted">or</Text>
                <View className="h-px flex-1 bg-border" />
              </View>

              <Button
                label="Continue with Google"
                variant="secondary"
                onPress={() => signIn({ email: "user@gmail.com" })}
              />
              <Button
                label="Continue with Apple"
                variant="secondary"
                onPress={() => signIn({ email: "user@icloud.com" })}
              />
            </View>

            <View className="flex-row justify-center gap-1">
              <Text className="text-muted">Don’t have an account?</Text>
              <Link href="/sign-up" className="font-semibold text-primary">
                Create Account
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
