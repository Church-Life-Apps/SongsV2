import React from "react";
import { FlatList, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Song } from "../models/SongsApiModels";
import { SongItem } from "./SongItem";
import { CONTAINER } from "./Screen";
import { useThemeColors } from "../hooks/useThemeColors";

export const EmptyState = ({ text, icon = "search" }: { text: string; icon?: "search" | "music" }) => {
  const { muted } = useThemeColors();
  return (
    <View className="items-center py-16 animate-fade-in">
      <Feather name={icon} size={28} color={muted} />
      <Text className="mt-3 text-base text-muted-light dark:text-muted-dark text-center">{text}</Text>
    </View>
  );
};

export const ItemDivider = () => <View className="h-px ms-14 bg-line-light dark:bg-line-dark" />;

const SongList = ({
  songs,
  onPress,
  emptyText = "No songs found.",
  header,
}: {
  songs: Song[];
  onPress: (item: Song) => void;
  emptyText?: string;
  header?: React.ReactElement;
}) => {
  return (
    <FlatList
      data={songs}
      renderItem={({ item }: { item: Song }) => <SongItem song={item} onPress={() => onPress(item)} />}
      keyExtractor={(item: Song) => item.id ?? `${item.songbookId}-${item.number}`}
      ItemSeparatorComponent={ItemDivider}
      ListHeaderComponent={header}
      ListEmptyComponent={<EmptyState text={emptyText} />}
      className="w-full animate-fade-in"
      contentContainerClassName={CONTAINER.list + " pt-2 pb-10"}
      keyboardShouldPersistTaps="handled"
    />
  );
};

export default SongList;
