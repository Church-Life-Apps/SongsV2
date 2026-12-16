import React from "react";
import { FlatList, View } from "react-native";
import { Songbook } from "../models/SongsApiModels";
import { BookItem } from "./BookItem";
import { CONTAINER } from "./Screen";

const SongbookList = ({
  songbooks,
  onPress,
  header,
}: {
  songbooks: Songbook[];
  onPress: (item: Songbook) => void;
  header?: React.ReactElement;
}) => {
  return (
    <FlatList
      className="w-full animate-fade-in"
      contentContainerClassName={CONTAINER.list + " pt-6 pb-10"}
      data={songbooks}
      keyExtractor={(book) => book.id}
      ListHeaderComponent={header}
      ItemSeparatorComponent={() => <View className="h-3" />}
      renderItem={({ item }) => <BookItem songbook={item} onPress={() => onPress(item)} />}
    />
  );
};

export default SongbookList;
