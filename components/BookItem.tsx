import React from "react";
import { Text, Image, Pressable, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Songbook } from "../models/SongsApiModels";
import { useThemeColors } from "../hooks/useThemeColors";

/* eslint-disable @typescript-eslint/no-require-imports -- Metro bundles static images through require() */
const images = {
  SHL: require("../assets/images/book_covers/SHL.jpg"),
  SFOG: require("../assets/images/book_covers/SFOG.png"),
  GENERIC: require("../assets/images/book_covers/generic.jpg"),
  // Add more book cover images here
};
/* eslint-enable @typescript-eslint/no-require-imports */

type ImageKeys = keyof typeof images; // "SHL" | "SFOG" | "GENERIC"

export const BookItem = ({ songbook, onPress }: { songbook: Songbook; onPress: () => void }) => {
  const { muted } = useThemeColors();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      accessibilityLabel={songbook.fullName}
      className="flex-row items-center gap-4 p-3 rounded-xl border bg-surface-light dark:bg-surface-dark border-line-light dark:border-line-dark transition-colors duration-150 hover:border-stone-300 hover:bg-stone-50 active:bg-stone-100 dark:hover:border-stone-600 dark:hover:bg-stone-700/60 dark:active:bg-stone-700"
    >
      <Image
        source={images[songbook.id.toUpperCase() as ImageKeys] ?? images["GENERIC"]}
        alt="Songbook cover"
        style={{ width: 56, height: 56 }}
        className="rounded-lg"
        resizeMode="cover"
      />
      <View className="flex-1">
        <Text
          numberOfLines={2}
          className="text-base sm:text-lg font-medium text-typography-light dark:text-typography-dark"
        >
          {songbook.fullName}
        </Text>
      </View>
      <Feather name="chevron-right" size={20} color={muted} />
    </Pressable>
  );
};
