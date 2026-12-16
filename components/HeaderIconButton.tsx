import React from "react";
import { Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";

interface HeaderIconButtonProps {
  icon: React.ComponentProps<typeof Feather>["name"];
  label: string;
  color: string;
  onPress: () => void;
}

/** 40×40 touch target with a soft hover / pressed background, used in the navigation header. */
const HeaderIconButton = ({ icon, label, color, onPress }: HeaderIconButtonProps) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={label}
    className="h-10 w-10 items-center justify-center rounded-full mx-1 sm:mx-2 transition-colors duration-150 hover:bg-stone-100 active:bg-stone-200 dark:hover:bg-stone-700 dark:active:bg-stone-600"
  >
    <Feather name={icon} size={22} color={color} />
  </Pressable>
);

export default HeaderIconButton;
