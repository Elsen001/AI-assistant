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

export default function SignUp() {
  const signUp = useAppStore((s) => s.signUp);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const passwordsMatch = password.length > 0 && password === confirm;
  const canSubmit =
    name.trim().length > 0 && email.trim().length > 0 && passwordsMatch;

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
                Create Your Account
              </Text>
              <Text className="text-base text-muted">
                Join thousands of entrepreneurs using AI to grow their business.
              </Text>
            </View>

            <View className="gap-4">
              <Input
                label="Full Name"
                placeholder="Enter your name"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                autoComplete="name"
              />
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
                placeholder="Create a password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
              <Input
                label="Confirm Password"
                placeholder="Confirm your password"
                value={confirm}
                onChangeText={setConfirm}
                secureTextEntry
              />
              {confirm.length > 0 && !passwordsMatch ? (
                <Text className="text-sm text-red-400">
                  Passwords do not match.
                </Text>
              ) : null}
            </View>

            <Button
              label="Create Account"
              disabled={!canSubmit}
              onPress={() =>
                signUp({ name: name.trim(), email: email.trim() })
              }
            />

            <View className="flex-row justify-center gap-1">
              <Text className="text-muted">Already have an account?</Text>
              <Link href="/login" className="font-semibold text-primary">
                Sign In
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
