import { Text, View } from "react-native";
import SongbookList from "../components/SongbookList";
import React, { useState, useEffect } from "react";
import { Songbook } from "../models/SongsApiModels";
import { fetchSongbooks } from "../services/SongsApi";
import { router } from "expo-router";
import Screen from "../components/Screen";
import LoadingSpinner from "../components/LoadingSpinner";

const navigateToSongbookPage = (songbook: Songbook) => {
  router.push({ pathname: "/[songbookId]", params: { songbookId: songbook.id } });
};

const Header = () => (
  <View className="mb-5">
    <Text className="text-2xl font-semibold text-typography-light dark:text-typography-dark">Choose a Songbook!</Text>
  </View>
);

export default function Page() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [songbooks, setSongbooks] = useState<Songbook[]>([]);

  useEffect(() => {
    fetchSongbooks()
      .then(setSongbooks)
      .catch(() => setSongbooks([]))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <Screen>
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <SongbookList songbooks={songbooks} onPress={navigateToSongbookPage} header={<Header />} />
      )}
    </Screen>
  );
}
