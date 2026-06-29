import { Text, TextInput, View, type TextInputProps } from "react-native";

import { colors } from "@/theme/colors";

interface InputProps extends TextInputProps {
  label: string;
}

/**
 * Labeled text field that matches the app surface/border styling.
 */
export function Input({ label, ...rest }: InputProps) {
  return (
    <View className="gap-2">
      <Text className="text-sm font-medium text-muted">{label}</Text>
      <TextInput
        placeholderTextColor={colors.muted}
        className="h-12 rounded-2xl border border-border bg-surface px-4 text-base text-white"
        {...rest}
      />
    </View>
  );
}
