import { Text, View } from "react-native";
import SongbookList from "../components/SongbookList";
import React, { useState, useEffect } from "react";
import { Songbook } from "../models/SongsApiModels";
import { fetchSongbooks } from "../services/SongsApi";
import { router, useNavigation } from "expo-router";
import { CommonActions, useIsFocused, useRoute } from "@react-navigation/native";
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
  const navigation = useNavigation();
  const { params } = useRoute();
  const isFocused = useIsFocused();

  // When another page is opened directly, Expo Router puts this one underneath it with a copy of that page's
  // params, so going back would show e.g. "/?songbookId=shl". This page takes no params, so drop them.
  // Runs again on focus because an update sent while the navigator is still starting up can be lost.
  useEffect(() => {
    if (params && Object.keys(params).length > 0) navigation.dispatch(CommonActions.replaceParams({}));
  }, [params, isFocused]);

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
