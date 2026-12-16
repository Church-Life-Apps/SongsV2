import { ActivityIndicator, Pressable, TextInput, View } from "react-native";
import React, { useMemo, useRef, useState } from "react";
import { Feather } from "@expo/vector-icons";
import { debounce } from "../utils/FunctionUtils";
import { useThemeColors } from "../hooks/useThemeColors";

interface SearchBarProps {
  onChange: (value: string) => void;
  placeholder: string;
  debounceWait?: number;
  loading?: boolean;
  className?: string;
}

export const SearchBar = ({ onChange, placeholder, debounceWait = 400, loading, className = "" }: SearchBarProps) => {
  const { muted } = useThemeColors();
  const debounced = useMemo(() => debounce((value: string) => onChange(value), debounceWait), [onChange, debounceWait]);

  const inputRef = useRef<TextInput>(null);
  const [value, setValue] = useState<string>("");
  const [focused, setFocused] = useState(false);

  const clearValue = () => {
    setValue("");
    onChange("");
    inputRef.current?.focus();
  };

  return (
    <View
      className={
        "flex-row items-center h-11 rounded-full border px-4 bg-surface-light dark:bg-surface-dark transition-colors duration-150 " +
        (focused
          ? "border-accent-light dark:border-accent-dark"
          : "border-line-light dark:border-line-dark hover:border-stone-300 dark:hover:border-stone-600") +
        " " +
        className
      }
    >
      <Feather name="search" size={18} color={muted} />
      <TextInput
        ref={inputRef}
        value={value}
        inputMode="search"
        accessibilityLabel={placeholder}
        placeholder={placeholder}
        placeholderTextColor={muted}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChangeText={(nextValue) => {
          setValue(nextValue);
          debounced(nextValue);
        }}
        className="flex-1 h-full px-3 text-base text-typography-light dark:text-typography-dark"
      />
      {loading ? (
        <ActivityIndicator size="small" color={muted} />
      ) : value ? (
        <Pressable
          onPress={clearValue}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          className="h-7 w-7 -me-1.5 items-center justify-center rounded-full animate-fade-in transition-colors hover:bg-stone-100 dark:hover:bg-stone-700"
        >
          <Feather name="x" size={16} color={muted} />
        </Pressable>
      ) : null}
    </View>
  );
};
