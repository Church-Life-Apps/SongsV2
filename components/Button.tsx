import { Feather } from "@expo/vector-icons";
import React from "react";
import { ActivityIndicator, Pressable, Text } from "react-native";
import { useThemeColors } from "../hooks/useThemeColors";

type Variant = "primary" | "secondary" | "ghost" | "danger";

const containerStyles: Record<Variant, string> = {
  primary: "bg-accent-light dark:bg-accent-dark border border-transparent hover:opacity-90 active:opacity-80",
  secondary:
    "bg-surface-light dark:bg-surface-dark border border-line-light dark:border-line-dark hover:bg-stone-100 active:bg-stone-200 dark:hover:bg-stone-700 dark:active:bg-stone-600",
  ghost:
    "bg-transparent border border-transparent hover:bg-stone-100 active:bg-stone-200 dark:hover:bg-stone-800 dark:active:bg-stone-700",
  danger:
    "bg-transparent border border-red-300 dark:border-red-900 hover:bg-red-50 active:bg-red-100 dark:hover:bg-red-950 dark:active:bg-red-900",
};

const textStyles: Record<Variant, string> = {
  primary: "text-white dark:text-stone-900",
  secondary: "text-typography-light dark:text-typography-dark",
  ghost: "text-typography-light dark:text-typography-dark",
  danger: "text-red-700 dark:text-red-400",
};

// Raw colors for icons (Feather doesn't read className)
const iconColors: Record<Variant, { light: string; dark: string }> = {
  primary: { light: "#ffffff", dark: "#1c1917" },
  secondary: { light: "#1c1917", dark: "#f5f5f4" },
  ghost: { light: "#57534e", dark: "#d6d3d1" },
  danger: { light: "#b91c1c", dark: "#f87171" },
};

interface ButtonProps {
  onPress?: () => void;
  title?: string;
  variant?: Variant;
  size?: "sm" | "md";
  className?: string;
  icon?: React.ComponentProps<typeof Feather>["name"];
  disabled?: boolean;
  loading?: boolean;
  accessibilityLabel?: string;
}

const Button = ({
  onPress,
  title,
  variant = "secondary",
  size = "md",
  className = "",
  icon,
  disabled,
  loading,
  accessibilityLabel,
}: ButtonProps) => {
  const { isDark } = useThemeColors();
  const iconColor = iconColors[variant][isDark ? "dark" : "light"];
  const isDisabled = disabled || loading;
  const sizing = size === "sm" ? (title ? "h-9 px-3" : "h-9 w-9") : title ? "h-10 px-4" : "h-10 w-10";

  return (
    <Pressable
      disabled={isDisabled}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{ disabled: isDisabled }}
      className={
        `flex-row items-center justify-center gap-2 rounded-lg transition-colors duration-150 ${sizing} ` +
        `${containerStyles[variant]} ${isDisabled ? "opacity-50" : ""} ${className}`
      }
    >
      {loading ? (
        <ActivityIndicator size="small" color={iconColor} />
      ) : icon ? (
        <Feather name={icon} size={size === "sm" ? 16 : 18} color={iconColor} />
      ) : null}
      {title ? (
        <Text className={`text-sm font-semibold select-none ${textStyles[variant]}`} numberOfLines={1}>
          {title}
        </Text>
      ) : null}
    </Pressable>
  );
};

export default Button;
