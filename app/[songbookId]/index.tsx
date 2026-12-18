import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { View } from "react-native";

import SongList from "../../components/SongList";
import { Song } from "../../models/SongsApiModels";
import { fetchSongs, fetchSongbookMetadata, searchSongs } from "../../services/SongsApi";
import { SearchBar } from "../../components/SearchBar";
import Screen, { CONTAINER } from "../../components/Screen";
import LoadingSpinner from "../../components/LoadingSpinner";
import { isNotFoundPrerender } from "../../utils/RouteUtils";
import NotFoundPage from "../+not-found";

export default function Page() {
  const params: { songbookId: string } = useLocalSearchParams();
  return isNotFoundPrerender(params) ? <NotFoundPage /> : <SongbookPage songbookId={params.songbookId} />;
}

function SongbookPage({ songbookId }: { songbookId: string }) {
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");
  const latestQuery = useRef<string>("");
  const navigation = useNavigation();
  const router = useRouter();

  useEffect(() => {
    setIsLoading(true);
    fetchSongs(songbookId)
      .then(setSongs)
      .catch(() => setSongs([]))
      .finally(() => setIsLoading(false));
    fetchSongbookMetadata(songbookId)
      .then((meta) => navigation.setOptions({ title: meta.fullName }))
      .catch(() => {});
  }, [songbookId]);

  const navigateToSong = (song: Song) => {
    router.push({
      pathname: "/[songbookId]/[songNumber]",
      params: { songbookId: song.songbookId, songNumber: song.number },
    });
  };

  // Keeps the current list on screen while a search is in flight; ignores out-of-order responses.
  const search = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      latestQuery.current = trimmed;
      setQuery(trimmed);
      setIsSearching(true);
      const request = trimmed.length > 0 ? searchSongs(trimmed, songbookId) : fetchSongs(songbookId);
      request
        .then((result) => {
          if (latestQuery.current === trimmed) setSongs(result);
        })
        .catch(() => {})
        .finally(() => {
          if (latestQuery.current === trimmed) setIsSearching(false);
        });
    },
    [songbookId]
  );

  return (
    <Screen>
      <View className={CONTAINER.list + " pt-4 pb-2"}>
        <SearchBar placeholder="Search by title, number, or lyrics" onChange={search} loading={isSearching} />
      </View>
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <SongList
          songs={songs}
          onPress={navigateToSong}
          emptyText={query ? `No songs match “${query}”` : "No songs found for this book."}
        />
      )}
    </Screen>
  );
}
