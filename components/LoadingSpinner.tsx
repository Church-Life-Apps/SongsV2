import React from "react";
import { ActivityIndicator, View } from "react-native";
import { useThemeColors } from "../hooks/useThemeColors";

const LoadingSpinner = ({ size = "large", className = "" }: { size?: "small" | "large"; className?: string }) => {
  const { muted } = useThemeColors();
  return (
    <View className={"w-full items-center justify-center py-12 " + className} accessibilityLabel="Loading">
      <ActivityIndicator size={size} color={muted} />
    </View>
  );
};

export default LoadingSpinner;
