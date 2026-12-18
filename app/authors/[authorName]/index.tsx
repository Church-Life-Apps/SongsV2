import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import React, { useState, useEffect, useMemo } from "react";
import { SectionList, Text, View } from "react-native";
import { cssInterop } from "nativewind";
import { Song } from "../../../models/SongsApiModels";
import { fetchSongbooks, fetchSongsByAuthor } from "../../../services/SongsApi";
import Screen, { CONTAINER, SectionLabel } from "../../../components/Screen";
import LoadingSpinner from "../../../components/LoadingSpinner";
import { SongItem } from "../../../components/SongItem";
import { EmptyState, ItemDivider } from "../../../components/SongList";

// NativeWind maps contentContainerClassName for FlatList/ScrollView, but not SectionList.
cssInterop(SectionList, { className: "style", contentContainerClassName: "contentContainerStyle" });

export default function Page() {
  const { authorName }: { authorName: string } = useLocalSearchParams();
  const [songs, setSongs] = useState<Song[]>([]);
  const [bookNames, setBookNames] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const navigation = useNavigation();
  const router = useRouter();

  useEffect(() => {
    setIsLoading(true);
    fetchSongsByAuthor(authorName)
      .then(setSongs)
      .catch(() => setSongs([]))
      .finally(() => setIsLoading(false));
    navigation.setOptions({ title: authorName });
  }, [authorName]);

  useEffect(() => {
    fetchSongbooks()
      .then((books) => setBookNames(Object.fromEntries(books.map((b) => [b.id, b.fullName]))))
      .catch(() => {});
  }, []);

  const sections = useMemo(() => {
    const grouped: Record<string, Song[]> = {};
    songs.forEach((song) => {
      (grouped[song.songbookId] ??= []).push(song);
    });
    return Object.entries(grouped).map(([bookId, data]) => ({
      title: bookNames[bookId] ?? bookId.toUpperCase(),
      data: [...data].sort((a, b) => a.number - b.number),
    }));
  }, [songs, bookNames]);

  const navigateToSong = (song: Song) => {
    router.push({
      pathname: "/[songbookId]/[songNumber]",
      params: { songbookId: song.songbookId, songNumber: song.number },
    });
  };

  const header = (
    <View className="mb-6">
      <Text className="text-xs font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
        Songs by
      </Text>
      <Text className="mt-1 text-2xl font-semibold text-typography-light dark:text-typography-dark">{authorName}</Text>
      <Text className="mt-1 text-sm text-muted-light dark:text-muted-dark">
        {songs.length} {songs.length === 1 ? "song" : "songs"}
      </Text>
    </View>
  );

  return (
    <Screen>
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id ?? `${item.songbookId}-${item.number}`}
          renderItem={({ item }) => <SongItem song={item} onPress={() => navigateToSong(item)} />}
          renderSectionHeader={({ section }) => (
            <View className="pt-4 pb-1 bg-background-light dark:bg-background-dark">
              <SectionLabel className="mb-0">{section.title}</SectionLabel>
            </View>
          )}
          ItemSeparatorComponent={ItemDivider}
          ListHeaderComponent={header}
          ListEmptyComponent={<EmptyState text="No songs found for this author." />}
          stickySectionHeadersEnabled
          className="w-full animate-fade-in"
          contentContainerClassName={CONTAINER.list + " pt-6 pb-10"}
        />
      )}
    </Screen>
  );
}
