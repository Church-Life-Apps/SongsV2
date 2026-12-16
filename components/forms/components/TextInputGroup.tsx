import React, { useState } from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";
import { useThemeColors } from "../../../hooks/useThemeColors";

interface TextInputGroupProps extends TextInputProps {
  label?: string | undefined;
  error?: string | undefined;
  helperText?: string | undefined;
  containerClassName?: string;
}

/** Shared input chrome so text inputs and pickers look identical. */
export const inputClasses = (focused: boolean, error?: boolean, padded = true) =>
  (padded ? "px-3 py-2 " : "") +
  "rounded-lg border text-base bg-surface-light dark:bg-surface-dark text-typography-light dark:text-typography-dark transition-colors duration-150 " +
  (error
    ? "border-red-500 dark:border-red-400"
    : focused
      ? "border-accent-light dark:border-accent-dark"
      : "border-line-light dark:border-line-dark hover:border-stone-300 dark:hover:border-stone-600");

export const FieldLabel = ({ children }: { children: React.ReactNode }) => (
  <Text className="text-sm font-medium mb-1.5 text-typography-light dark:text-typography-dark">{children}</Text>
);

const TextInputGroup = ({
  label,
  error,
  helperText,
  containerClassName = "",
  multiline,
  onFocus,
  onBlur,
  ...rest
}: TextInputGroupProps) => {
  const [focused, setFocused] = useState(false);
  const { muted } = useThemeColors();

  return (
    <View className={(containerClassName.includes("mb-") ? "" : "mb-4 ") + containerClassName}>
      {label ? <FieldLabel>{label}</FieldLabel> : null}
      <TextInput
        multiline={multiline}
        placeholderTextColor={muted}
        className={inputClasses(focused, !!error) + (multiline ? " min-h-[96px] leading-relaxed" : "")}
        style={multiline ? { textAlignVertical: "top" } : undefined}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        {...rest}
      />
      {error ? (
        <Text className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</Text>
      ) : helperText ? (
        <Text className="mt-1 text-xs text-muted-light dark:text-muted-dark">{helperText}</Text>
      ) : null}
    </View>
  );
};

export default TextInputGroup;
