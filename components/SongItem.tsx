import React from "react";
import { Pressable, Text, View } from "react-native";
import { Song } from "../models/SongsApiModels";

export const SongItem = ({ song, onPress }: { song: Song; onPress: () => void }) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="link"
    accessibilityLabel={`${song.number}. ${song.title}`}
    className="flex-row items-center gap-3 py-3 px-2 -mx-2 rounded-lg transition-colors duration-150 hover:bg-stone-100 active:bg-stone-200 dark:hover:bg-stone-800 dark:active:bg-stone-700"
  >
    <Text className="w-11 text-right text-lg font-semibold tabular-nums text-muted-light dark:text-muted-dark">
      {song.number}
    </Text>
    <View className="flex-1">
      <Text numberOfLines={2} className="text-base font-medium text-typography-light dark:text-typography-dark">
        {song.title}
      </Text>
      {song.author ? (
        <Text numberOfLines={1} className="text-sm mt-0.5 text-muted-light dark:text-muted-dark">
          {song.author}
        </Text>
      ) : null}
    </View>
  </Pressable>
);
